import {
  createHash,
  randomBytes,
  scrypt,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import {
  chmodSync,
  createReadStream,
  existsSync,
  mkdirSync,
  statSync,
} from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { DatabaseSync } from "node:sqlite";

const scryptAsync = promisify(scrypt);
const projectDirectory = fileURLToPath(new URL("../", import.meta.url));
const defaultDatabasePath = path.join(
  projectDirectory,
  "server",
  "data",
  "velora.sqlite"
);
const distributionDirectory = path.join(projectDirectory, "dist");
const cookieName = "velora_session";
const sessionDurationMs = 7 * 24 * 60 * 60 * 1000;
const sessionDurationSeconds = sessionDurationMs / 1000;
const scryptOptions = { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const dummySalt = Buffer.alloc(16, 0x56);
const dummyHash = scryptSync("velora-auth-dummy", dummySalt, 64, scryptOptions);
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const hashToken = (token) =>
  createHash("sha256").update(token).digest("hex");

const hashPassword = async (password, salt = randomBytes(16)) => {
  const hash = await scryptAsync(password, salt, 64, scryptOptions);
  return { salt, hash: Buffer.from(hash) };
};

const readJsonBody = async (request) => {
  if (!request.headers["content-type"]?.startsWith("application/json")) {
    throw new HttpError(415, "Send this request as JSON.");
  }

  const chunks = [];
  let length = 0;

  for await (const chunk of request) {
    length += chunk.length;
    if (length > 10 * 1024) {
      throw new HttpError(413, "This request is too large.");
    }
    chunks.push(chunk);
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new HttpError(400, "The request body must be valid JSON.");
  }
};

const getCookie = (request, name) => {
  const cookieHeader = request.headers.cookie;
  if (!cookieHeader) return null;

  for (const cookie of cookieHeader.split(";")) {
    const [key, ...valueParts] = cookie.trim().split("=");
    if (key === name) return valueParts.join("=");
  }

  return null;
};

const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  createdAt: new Date(user.created_at).toISOString(),
});

export const createAuthServer = ({
  databasePath = process.env.DATABASE_PATH || defaultDatabasePath,
  appOrigin = process.env.APP_ORIGIN || "http://localhost:5173",
  isProduction = process.env.NODE_ENV === "production",
} = {}) => {
  const allowedOrigin = new URL(appOrigin).origin;
  const resolvedDatabasePath = path.isAbsolute(databasePath)
    ? databasePath
    : path.resolve(projectDirectory, databasePath);
  mkdirSync(path.dirname(resolvedDatabasePath), {
    recursive: true,
    mode: 0o700,
  });

  const database = new DatabaseSync(resolvedDatabasePath);
  database.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password_salt BLOB NOT NULL,
      password_hash BLOB NOT NULL,
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS sessions_expiry_idx ON sessions(expires_at);
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at INTEGER NOT NULL,
      status TEXT NOT NULL,
      items_json TEXT NOT NULL,
      customer_json TEXT NOT NULL,
      subtotal REAL NOT NULL,
      shipping REAL NOT NULL,
      total REAL NOT NULL
    );
    CREATE INDEX IF NOT EXISTS orders_user_created_idx
      ON orders(user_id, created_at DESC);
  `);
  chmodSync(resolvedDatabasePath, 0o600);

  const attempts = new Map();
  const userByEmail = database.prepare(
    "SELECT id, name, email, password_salt, password_hash, created_at FROM users WHERE email = ?"
  );
  const userById = database.prepare(
    "SELECT id, name, email, created_at FROM users WHERE id = ?"
  );
  const publicOrder = (order) => ({
    id: order.id,
    date: new Date(order.created_at).toISOString(),
    status: order.status,
    items: JSON.parse(order.items_json),
    customer: JSON.parse(order.customer_json),
    subtotal: order.subtotal,
    shipping: order.shipping,
    total: order.total,
  });

  const requireUser = (request) => {
    const user = findSessionUser(request);
    if (!user) {
      throw new HttpError(401, "Sign in to view or place orders.");
    }
    return user;
  };

  const setSessionCookie = (response, token) => {
    const secure = isProduction ? "; Secure" : "";
    response.setHeader(
      "Set-Cookie",
      `${cookieName}=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${sessionDurationSeconds}${secure}`
    );
  };

  const clearSessionCookie = (response) => {
    const secure = isProduction ? "; Secure" : "";
    response.setHeader(
      "Set-Cookie",
      `${cookieName}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${secure}`
    );
  };

  const sendJson = (response, status, value) => {
    response.writeHead(status, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    });
    response.end(JSON.stringify(value));
  };

  const requireAllowedOrigin = (request) => {
    if (request.headers.origin !== allowedOrigin) {
      throw new HttpError(403, "This request origin is not allowed.");
    }
  };

  const consumeRateLimit = (request) => {
    const now = Date.now();
    const windowMs = 15 * 60 * 1000;
    const limit = 10;

    for (const [key, attempt] of attempts) {
      if (attempt.resetAt <= now) attempts.delete(key);
    }

    const key = request.socket.remoteAddress || "unknown";
    let attempt = attempts.get(key);
    if (!attempt || attempt.resetAt <= now) {
      attempt = { count: 0, resetAt: now + windowMs };
      attempts.set(key, attempt);
    }

    if (attempt.count >= limit) {
      throw new HttpError(429, "Too many attempts. Please try again later.");
    }
    attempt.count += 1;
  };

  const createSession = (userId, response) => {
    const token = randomBytes(32).toString("base64url");
    database
      .prepare(
        "INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)"
      )
      .run(hashToken(token), userId, Date.now() + sessionDurationMs);
    setSessionCookie(response, token);
  };

  const findSessionUser = (request) => {
    const token = getCookie(request, cookieName);
    if (!token || token.length > 128) return null;

    const now = Date.now();
    database.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(now);
    const session = database
      .prepare(
        "SELECT user_id FROM sessions WHERE token_hash = ? AND expires_at > ?"
      )
      .get(hashToken(token), now);

    return session ? userById.get(session.user_id) : null;
  };

  const handleApi = async (request, response, url) => {
    if (url.pathname === "/api/health" && request.method === "GET") {
      sendJson(response, 200, { status: "ok" });
      return;
    }

    if (url.pathname === "/api/auth/me" && request.method === "GET") {
      const user = findSessionUser(request);
      if (!user) {
        sendJson(response, 200, { user: null });
        return;
      }
      sendJson(response, 200, { user: publicUser(user) });
      return;
    }

    if (
      url.pathname === "/api/auth/signup" ||
      url.pathname === "/api/auth/login" ||
      url.pathname === "/api/auth/logout"
    ) {
      requireAllowedOrigin(request);
    }

    if (url.pathname === "/api/auth/signup" && request.method === "POST") {
      consumeRateLimit(request);
      const body = await readJsonBody(request);
      const name = typeof body?.name === "string" ? body.name.trim() : "";
      const email =
        typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
      const password = typeof body?.password === "string" ? body.password : "";

      if (!name || name.length > 80) {
        throw new HttpError(400, "Enter a name between 1 and 80 characters.");
      }
      if (
        email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ) {
        throw new HttpError(400, "Enter a valid email address.");
      }
      if (password.length < 10 || password.length > 128) {
        throw new HttpError(
          400,
          "Use a password between 10 and 128 characters."
        );
      }

      const { salt, hash } = await hashPassword(password);
      let result;
      try {
        result = database
          .prepare(
            "INSERT INTO users (name, email, password_salt, password_hash, created_at) VALUES (?, ?, ?, ?, ?)"
          )
          .run(name, email, salt, hash, Date.now());
      } catch (error) {
        if (error.message.includes("UNIQUE constraint failed: users.email")) {
          throw new HttpError(
            409,
            "An account with that email already exists."
          );
        }
        throw error;
      }

      const user = userById.get(Number(result.lastInsertRowid));
      createSession(user.id, response);
      sendJson(response, 201, { user: publicUser(user) });
      return;
    }

    if (url.pathname === "/api/auth/login" && request.method === "POST") {
      consumeRateLimit(request);
      const body = await readJsonBody(request);
      const email =
        typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
      const password = typeof body?.password === "string" ? body.password : "";
      const user = userByEmail.get(email);

      if (!password || password.length > 128) {
        throw new HttpError(401, "Email or password is incorrect.");
      }

      const salt = user ? Buffer.from(user.password_salt) : dummySalt;
      const expectedHash = user ? Buffer.from(user.password_hash) : dummyHash;
      const { hash } = await hashPassword(password, salt);
      if (!user || !timingSafeEqual(hash, expectedHash)) {
        throw new HttpError(401, "Email or password is incorrect.");
      }

      const sessionUser = userById.get(user.id);
      createSession(sessionUser.id, response);
      sendJson(response, 200, { user: publicUser(sessionUser) });
      return;
    }

    if (url.pathname === "/api/auth/logout" && request.method === "POST") {
      const token = getCookie(request, cookieName);
      if (token && token.length <= 128) {
        database
          .prepare("DELETE FROM sessions WHERE token_hash = ?")
          .run(hashToken(token));
      }
      clearSessionCookie(response);
      sendJson(response, 200, { message: "You have been signed out." });
      return;
    }

    if (url.pathname === "/api/orders" && request.method === "GET") {
      const user = requireUser(request);
      const orders = database
        .prepare(
          "SELECT id, created_at, status, items_json, customer_json, subtotal, shipping, total FROM orders WHERE user_id = ? ORDER BY created_at DESC"
        )
        .all(user.id)
        .map(publicOrder);
      sendJson(response, 200, { orders });
      return;
    }

    if (url.pathname === "/api/orders" && request.method === "POST") {
      requireAllowedOrigin(request);
      const user = requireUser(request);
      const body = await readJsonBody(request);
      if (!Array.isArray(body?.items) || body.items.length === 0 || body.items.length > 50) {
        throw new HttpError(400, "Add between 1 and 50 items to your order.");
      }

      const items = body.items.map((item) => {
        if (
          !item ||
          (typeof item.id !== "string" && typeof item.id !== "number") ||
          typeof item.name !== "string" ||
          !item.name.trim() ||
          item.name.length > 160 ||
          !Number.isFinite(Number(item.price)) ||
          Number(item.price) <= 0 ||
          !Number.isInteger(Number(item.quantity)) ||
          Number(item.quantity) < 1 ||
          Number(item.quantity) > 99
        ) {
          throw new HttpError(400, "One or more order items are invalid.");
        }

        const optionalText = (value, limit) =>
          typeof value === "string" ? value.slice(0, limit) : "";

        return {
          id: String(item.id).slice(0, 100),
          name: item.name.trim(),
          image: optionalText(item.image, 2048),
          price: Number(item.price),
          quantity: Number(item.quantity),
          size: optionalText(item.size, 40),
          color: optionalText(item.color, 80),
          category: optionalText(item.category, 80),
        };
      });

      const customer = body.customer;
      const customerFields = [
        ["firstName", 80],
        ["lastName", 80],
        ["phone", 40],
        ["address", 200],
        ["city", 100],
        ["state", 100],
        ["country", 100],
      ];
      if (
        !customer ||
        customerFields.some(
          ([field, limit]) =>
            typeof customer[field] !== "string" ||
            !customer[field].trim() ||
            customer[field].length > limit
        ) ||
        typeof customer.email !== "string" ||
        customer.email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)
      ) {
        throw new HttpError(400, "Enter complete and valid delivery details.");
      }

      const safeCustomer = {
        firstName: customer.firstName.trim(),
        lastName: customer.lastName.trim(),
        email: customer.email.trim().toLowerCase(),
        phone: customer.phone.trim(),
        address: customer.address.trim(),
        city: customer.city.trim(),
        state: customer.state.trim(),
        country: customer.country.trim(),
      };
      const subtotal = Number(
        items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
      );
      const shipping = subtotal >= 100 ? 0 : 10;
      const total = Number((subtotal + shipping).toFixed(2));
      const id = `VEL-${Date.now()}-${randomBytes(3).toString("hex").toUpperCase()}`;
      const createdAt = Date.now();

      database
        .prepare(
          "INSERT INTO orders (id, user_id, created_at, status, items_json, customer_json, subtotal, shipping, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
        )
        .run(
          id,
          user.id,
          createdAt,
          "Ordered",
          JSON.stringify(items),
          JSON.stringify(safeCustomer),
          subtotal,
          shipping,
          total
        );

      const order = database
        .prepare(
          "SELECT id, created_at, status, items_json, customer_json, subtotal, shipping, total FROM orders WHERE id = ? AND user_id = ?"
        )
        .get(id, user.id);
      sendJson(response, 201, { order: publicOrder(order) });
      return;
    }

    const orderStatusMatch = url.pathname.match(/^\/api\/orders\/([^/]+)\/status$/);
    if (orderStatusMatch && request.method === "PATCH") {
      requireAllowedOrigin(request);
      const user = requireUser(request);
      const body = await readJsonBody(request);
      const allowedStatuses = ["Ordered", "Processing", "Shipped", "Delivered"];
      if (!allowedStatuses.includes(body?.status)) {
        throw new HttpError(400, "Choose a valid order status.");
      }

      const result = database
        .prepare("UPDATE orders SET status = ? WHERE id = ? AND user_id = ?")
        .run(body.status, orderStatusMatch[1], user.id);
      if (result.changes === 0) {
        throw new HttpError(404, "Order not found.");
      }
      sendJson(response, 200, { status: body.status });
      return;
    }

    sendJson(response, 404, { error: "API endpoint not found." });
  };

  const serveFrontend = (request, response, pathname) => {
    if (request.method !== "GET" && request.method !== "HEAD") {
      sendJson(response, 404, { error: "Page not found." });
      return;
    }

    let decodedPath;
    try {
      decodedPath = decodeURIComponent(pathname);
    } catch {
      sendJson(response, 400, { error: "Invalid URL path." });
      return;
    }

    const relativePath =
      decodedPath === "/" ? "index.html" : decodedPath.slice(1);
    const requestedFile = path.resolve(distributionDirectory, relativePath);
    if (!requestedFile.startsWith(`${distributionDirectory}${path.sep}`)) {
      sendJson(response, 404, { error: "Page not found." });
      return;
    }

    let filePath = requestedFile;
    if (!existsSync(filePath) || !statSync(filePath).isFile()) {
      if (path.extname(decodedPath)) {
        sendJson(response, 404, { error: "File not found." });
        return;
      }
      filePath = path.join(distributionDirectory, "index.html");
    }

    if (!existsSync(filePath)) {
      sendJson(response, 503, {
        error: "Build the website before starting the server.",
      });
      return;
    }

    const cacheControl = filePath.includes(`${path.sep}assets${path.sep}`)
      ? "public, max-age=31536000, immutable"
      : "no-cache";
    response.writeHead(200, {
      "Content-Type":
        mimeTypes[path.extname(filePath)] || "application/octet-stream",
      "Cache-Control": cacheControl,
    });

    if (request.method === "HEAD") {
      response.end();
      return;
    }

    createReadStream(filePath)
      .on("error", (error) => {
        console.error("Failed to serve a static file:", error);
        if (!response.headersSent) {
          sendJson(response, 500, { error: "Unable to load this page." });
        } else {
          response.destroy(error);
        }
      })
      .pipe(response);
  };

  const server = createServer(async (request, response) => {
    response.setHeader("X-Content-Type-Options", "nosniff");
    response.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    response.setHeader("X-Frame-Options", "DENY");

    try {
      const url = new URL(request.url, "http://localhost");
      if (url.pathname.startsWith("/api/")) {
        await handleApi(request, response, url);
      } else {
        serveFrontend(request, response, url.pathname);
      }
    } catch (error) {
      if (error instanceof HttpError) {
        sendJson(response, error.status, { error: error.message });
      } else {
        console.error("Authentication API request failed:", error);
        sendJson(response, 500, {
          error: "Unable to complete this request.",
        });
      }
    }
  });

  server.database = database;
  return server;
};
