import { createAuthServer } from "./auth-server.js";

if (process.env.NODE_ENV === "production") {
  if (!process.env.APP_ORIGIN) {
    throw new Error(
      "Set APP_ORIGIN to the public HTTPS origin before production startup."
    );
  }
  if (new URL(process.env.APP_ORIGIN).protocol !== "https:") {
    throw new Error("APP_ORIGIN must use HTTPS in production.");
  }
}

const port = Number(process.env.PORT || 3001);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be a valid TCP port.");
}

process.umask(0o077);
const server = createAuthServer();

server.listen(port, "0.0.0.0", () => {
  console.log(`VELORA server listening on port ${port}`);
});

const shutdown = () => {
  server.close(() => {
    server.database.close();
    process.exit(0);
  });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
