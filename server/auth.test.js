import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { createAuthServer } from "./auth-server.js";

const appOrigin = "http://localhost:5173";

const createFixture = async (t) => {
  const directory = mkdtempSync(path.join(tmpdir(), "velora-auth-"));
  const server = createAuthServer({
    databasePath: path.join(directory, "auth.sqlite"),
    appOrigin,
    isProduction: false,
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();

  t.after(async () => {
    const closed = once(server, "close");
    server.close();
    await closed;
    server.database.close();
    rmSync(directory, { recursive: true, force: true });
  });

  return {
    url: `http://127.0.0.1:${port}`,
    database: server.database,
  };
};

const sendJson = (url, endpoint, body, options = {}) => {
  const { headers = {}, ...fetchOptions } = options;
  return fetch(`${url}/api/auth/${endpoint}`, {
    method: "POST",
    ...fetchOptions,
    headers: {
      Origin: appOrigin,
      "Content-Type": "application/json",
      ...headers,
    },
    body: JSON.stringify(body),
  });
};

const cookieFrom = (response) => response.headers.get("set-cookie").split(";")[0];

test("signup stores a password hash and creates an HTTP-only session", async (t) => {
  const { url, database } = await createFixture(t);
  const response = await sendJson(url, "signup", {
    name: "  Velora Guest ",
    email: "  Guest@Example.com ",
    password: "A secure password",
  });
  const result = await response.json();
  const cookie = cookieFrom(response);

  assert.equal(response.status, 201);
  assert.deepEqual(result.user.name, "Velora Guest");
  assert.equal(result.user.email, "guest@example.com");
  assert.equal("password" in result.user, false);
  assert.match(response.headers.get("set-cookie"), /HttpOnly/);
  assert.match(response.headers.get("set-cookie"), /SameSite=Lax/);

  const account = url + "/api/auth/me";
  const meResponse = await fetch(account, { headers: { Cookie: cookie } });
  assert.equal(meResponse.status, 200);

  const storedUser = database
    .prepare("SELECT password_salt, password_hash FROM users WHERE email = ?")
    .get("guest@example.com");
  assert.equal(storedUser.password_salt.length, 16);
  assert.equal(storedUser.password_hash.length, 64);
  assert.notEqual(storedUser.password_hash.toString(), "A secure password");
  const storedSession = database
    .prepare("SELECT token_hash FROM sessions")
    .get();
  assert.notEqual(storedSession.token_hash, cookie.split("=")[1]);
});

test("login rejects bad credentials and logout invalidates its session", async (t) => {
  const { url } = await createFixture(t);
  await sendJson(url, "signup", {
    name: "Velora Guest",
    email: "guest@example.com",
    password: "A secure password",
  });

  const badLogin = await sendJson(url, "login", {
    email: "guest@example.com",
    password: "not the password",
  });
  assert.equal(badLogin.status, 401);
  assert.deepEqual(await badLogin.json(), {
    error: "Email or password is incorrect.",
  });

  const login = await sendJson(url, "login", {
    email: "guest@example.com",
    password: "A secure password",
  });
  assert.equal(login.status, 200);
  const cookie = cookieFrom(login);

  const logout = await sendJson(
    url,
    "logout",
    {},
    { headers: { Cookie: cookie } }
  );
  assert.equal(logout.status, 200);
  assert.match(logout.headers.get("set-cookie"), /Max-Age=0/);

  const meResponse = await fetch(`${url}/api/auth/me`, {
    headers: { Cookie: cookie },
  });
  assert.equal(meResponse.status, 200);
  assert.deepEqual(await meResponse.json(), { user: null });
});

test("signup validates input, rejects duplicate emails and checks request origin", async (t) => {
  const { url } = await createFixture(t);
  const invalidOrigin = await sendJson(
    url,
    "signup",
    { name: "A", email: "a@example.com", password: "A secure password" },
    { headers: { Origin: "https://untrusted.example" } }
  );
  assert.equal(invalidOrigin.status, 403);

  const invalidPassword = await sendJson(url, "signup", {
    name: "A",
    email: "a@example.com",
    password: "short",
  });
  assert.equal(invalidPassword.status, 400);

  const signup = await sendJson(url, "signup", {
    name: "Velora Guest",
    email: "a@example.com",
    password: "A secure password",
  });
  assert.equal(signup.status, 201);

  const duplicate = await sendJson(url, "signup", {
    name: "Another Guest",
    email: "A@EXAMPLE.COM",
    password: "Another secure password",
  });
  assert.equal(duplicate.status, 409);
});

test("orders persist for their owner and are isolated between accounts", async (t) => {
  const { url, database } = await createFixture(t);
  const firstSignup = await sendJson(url, "signup", {
    name: "First Customer",
    email: "first@example.com",
    password: "A secure password",
  });
  const firstCookie = cookieFrom(firstSignup);
  const orderDetails = {
    items: [
      {
        id: "shirt-1",
        name: "Everyday Shirt",
        image: "/shirt.jpg",
        price: 45,
        quantity: 2,
        size: "M",
        color: "Cream",
      },
    ],
    customer: {
      firstName: "First",
      lastName: "Customer",
      email: "first@example.com",
      phone: "123456789",
      address: "1 Test Street",
      city: "Lagos",
      state: "Lagos",
      country: "Nigeria",
    },
    subtotal: 1,
    shipping: 1,
    total: 2,
  };

  const unauthorized = await fetch(`${url}/api/orders`);
  assert.equal(unauthorized.status, 401);

  const placed = await fetch(`${url}/api/orders`, {
    method: "POST",
    headers: {
      Origin: appOrigin,
      Cookie: firstCookie,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(orderDetails),
  });
  const { order } = await placed.json();
  assert.equal(placed.status, 201);
  assert.equal(order.subtotal, 90);
  assert.equal(order.shipping, 10);
  assert.equal(order.total, 100);
  assert.equal(order.status, "Ordered");

  const secondSignup = await sendJson(url, "signup", {
    name: "Second Customer",
    email: "second@example.com",
    password: "A secure password",
  });
  const secondCookie = cookieFrom(secondSignup);
  const secondOrders = await fetch(`${url}/api/orders`, {
    headers: { Cookie: secondCookie },
  });
  assert.deepEqual(await secondOrders.json(), { orders: [] });

  const firstOrders = await fetch(`${url}/api/orders`, {
    headers: { Cookie: firstCookie },
  });
  assert.deepEqual((await firstOrders.json()).orders, [order]);

  const otherAccountStatusUpdate = await fetch(
    `${url}/api/orders/${order.id}/status`,
    {
      method: "PATCH",
      headers: {
        Origin: appOrigin,
        Cookie: secondCookie,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status: "Shipped" }),
    }
  );
  assert.equal(otherAccountStatusUpdate.status, 404);

  const ownerStatusUpdate = await fetch(
    `${url}/api/orders/${order.id}/status`,
    {
      method: "PATCH",
      headers: {
        Origin: appOrigin,
        Cookie: firstCookie,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status: "Processing" }),
    }
  );
  assert.equal(ownerStatusUpdate.status, 200);
  const updatedOrders = await fetch(`${url}/api/orders`, {
    headers: { Cookie: firstCookie },
  });
  assert.equal((await updatedOrders.json()).orders[0].status, "Processing");

  const storedOrders = database
    .prepare("SELECT COUNT(*) AS count FROM orders")
    .get();
  assert.equal(storedOrders.count, 1);
});
