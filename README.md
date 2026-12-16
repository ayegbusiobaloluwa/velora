# VELORA

VELORA is a React storefront powered by Vite, with a Node.js and SQLite API for
account registration, login, session management, and account-owned order
history.

## Requirements

- Node.js 22.9 or newer
- npm

## Local development

Install dependencies and start the frontend and API together:

```sh
npm install
cp .env.example .env
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The API runs on port 3001,
and Vite proxies `/api` requests to it. The SQLite database is created at
`server/data/velora.sqlite` by default.

Run the auth API tests with:

```sh
npm test
```

## Production

Build the frontend and start the Node.js server:

```sh
npm run build
NODE_ENV=production APP_ORIGIN=https://your-domain.example npm start
```

Production requires `APP_ORIGIN` to be the public HTTPS origin. Set `PORT` to
choose the server port, and optionally set `DATABASE_PATH` to choose another
SQLite file location. Keep the database on persistent storage, terminate TLS
over HTTPS, and do not expose the SQLite file publicly.
