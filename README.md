# Kosha Bank — Banking Management System

A full-stack **banking management system** built with **React + Vite** on the frontend, **Spring Boot** on the backend, and **MySQL** for persistence. It covers user authentication, account creation, deposits, withdrawals, money transfers, and transaction history — wrapped in a modern maroon & gold banking UI.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3-6DB33F?logo=springboot&logoColor=white)
![Java](https://img.shields.io/badge/Java-17-ED8B00?logo=openjdk&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Frontend-Vercel-000000?logo=vercel&logoColor=white)
![Deployed on Railway](https://img.shields.io/badge/Backend-Railway-0B0D0E?logo=railway&logoColor=white)

---

## Live Demo

| Service | URL |
|---|---|
| **Frontend** | https://koshabank.vercel.app/ |
| **Backend API** | https://koshabank.up.railway.app/api |
| **Health check** | https://koshabank.up.railway.app/api/health |

**Demo login**

```
Email:    demo@banking.local
Password: Demo@12345
```

> The app is a demo/educational project. Do not use it for real money.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Frontend Routes](#frontend-routes)
- [API Reference](#api-reference)
- [Database Schema](#database-schema)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)
- [Security](#security)
- [Notes & Limitations](#notes--limitations)

---

## Overview

Kosha Bank simulates the core workflow of a retail bank:

1. A visitor lands on a public marketing page and can **register** or **log in**.
2. After login, the user reaches a **dashboard** showing total customers, total balance, transactions, and deposits.
3. From the sidebar the user can **create bank accounts**, **browse all accounts**, **view account details**, and **deposit / withdraw / transfer money**.
4. Every money movement is recorded in a **transaction history** with the balance after each transaction.

Authentication is handled with **JWT** (stateless). Passwords are hashed with **BCrypt**. All banking endpoints require a valid `Bearer` token, except `/api/auth/**` and `/api/health`.

---

## Features

- **Public landing page** — hero, features, security, why-choose, and footer sections.
- **Register / Login** — email + password auth, password visibility toggle, JWT stored client-side.
- **Dashboard** — total customers, total balance, total transactions, total deposits, recent accounts and recent transactions.
- **Create Account** — auto-generated account number, duplicate email check, savings/current type, initial deposit.
- **All Accounts** — list, search, and delete accounts.
- **Account Details** — balance and full transaction history for a single account.
- **Deposit / Withdraw / Transfer** — one page for all three operations.
  - Withdrawing more than the balance returns a clear **"Insufficient Balance"** error.
  - Transfers are **transactional**: both accounts are updated atomically, and both ledgers record `TRANSFER_OUT` / `TRANSFER_IN`.
- **Transaction history** — type, amount, status, balance after, related account, timestamp.
- **Responsive UI** — mobile hamburger drawer, adaptive cards, reduced-motion support.
- **Protected routes** — banking pages redirect to `/login` when there is no session.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite 5, React Router 6, Axios |
| Styling | Hand-written CSS (custom maroon & gold theme, no UI framework) |
| Backend | Java 17, Spring Boot 3, Spring Web, Spring Security, Spring Data JPA |
| Auth | JWT (HS256) + BCrypt password hashing |
| Database | MySQL 8 (H2 in-memory for the `dev` profile) |
| Build | Maven (backend), npm / Vite (frontend) |
| Hosting | Vercel (frontend), Railway (backend + MySQL) |

---

## Architecture

```
┌────────────────────┐        HTTPS / JSON        ┌─────────────────────────┐
│   React SPA        │  ───────────────────────▶  │   Spring Boot REST API  │
│   (Vercel)         │   Authorization: Bearer    │   (Railway)             │
│                    │  ◀───────────────────────  │                         │
│  Landing / Auth    │                            │  Controller → Service   │
│  Dashboard         │                            │        ↓                │
│  Accounts / Money  │                            │  Repository (JPA)       │
└────────────────────┘                            └───────────┬─────────────┘
                                                              │ JDBC
                                                              ▼
                                                  ┌─────────────────────────┐
                                                  │   MySQL database        │
                                                  │   (Railway)             │
                                                  │   users · accounts ·    │
                                                  │   transactions          │
                                                  └─────────────────────────┘
```

- The frontend never talks to the database directly — every action goes through the REST API.
- `Controller` handles HTTP, `Service` holds the business logic, `Repository` talks to MySQL.
- Transfer logic is wrapped in `@Transactional` so a partial transfer can never be committed.

---

## Project Structure

```
Banking Management/
├── backend/
│   ├── pom.xml
│   ├── Procfile                    # Railway start command
│   ├── railway.toml                # Railway deploy + healthcheck config
│   ├── database.sql                # Reference SQL schema
│   └── src/main/
│       ├── java/com/codeupto/banking/
│       │   ├── BankingApplication.java
│       │   ├── config/             # CORS (WebConfig)
│       │   ├── security/           # SecurityConfig, JwtService, JwtAuthenticationFilter
│       │   ├── controller/         # Auth, Account, Dashboard, Health
│       │   ├── service/ + impl/    # Business logic (AccountServiceImpl, AuthServiceImpl)
│       │   ├── repository/         # Account, Transaction, User repositories
│       │   ├── entity/             # Account, TransactionRecord, User
│       │   ├── enums/              # AccountType, TransactionType, TransactionStatus
│       │   ├── dto/request|response/
│       │   ├── mapper/             # Entity → DTO
│       │   ├── exception/          # GlobalExceptionHandler + custom exceptions
│       │   └── util/               # AccountNumberGenerator
│       └── resources/
│           ├── application.properties
│           └── application-dev.properties   # H2 in-memory demo profile
│
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── vercel.json                 # SPA rewrite to index.html
    ├── .env.example
    ├── public/favicon.svg
    └── src/
        ├── main.jsx
        ├── App.jsx                 # Routes + protected routes
        ├── index.css               # Full theme
        ├── services/api.js         # Axios instance + JWT interceptors
        ├── components/             # Sidebar, Icons
        └── pages/
            ├── Landing.jsx
            ├── Login.jsx
            ├── Register.jsx
            ├── Dashboard.jsx
            ├── CreateAccount.jsx
            ├── AllAccounts.jsx
            ├── AccountDetails.jsx
            └── MoneyAction.jsx
```

---

## Frontend Routes

| Route | Access | Page |
|---|---|---|
| `/` | Public | Landing page when logged out, Dashboard when logged in |
| `/login` | Public | Login |
| `/register` | Public | Register |
| `/create-account` | Protected | Create a bank account |
| `/accounts` | Protected | All accounts (search / delete) |
| `/account-details` | Protected | Account balance + transaction history |
| `/money-action` | Protected | Deposit / Withdraw / Transfer |

Protected routes redirect to `/login` if no valid token is stored.

---

## API Reference

Base path: `/api`

### Auth & health (public)

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register a user and return a JWT |
| `POST` | `/api/auth/login` | Log in and return a JWT |
| `GET` | `/api/health` | Health check (`{"status":"UP"}`) |

### Accounts (JWT required)

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/accounts` | Create a bank account |
| `GET` | `/api/accounts` | List all accounts |
| `GET` | `/api/accounts/{accountNumber}` | Account details / balance |
| `DELETE` | `/api/accounts/{accountNumber}` | Delete an account |
| `POST` | `/api/accounts/deposit` | Deposit money |
| `POST` | `/api/accounts/withdraw` | Withdraw money |
| `POST` | `/api/accounts/transfer` | Transfer money between accounts |
| `GET` | `/api/accounts/{accountNumber}/transactions` | Transaction history |

### Dashboard (JWT required)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/dashboard/stats` | Total customers, balance, transactions, deposits |

### Login example

```bash
curl -X POST https://koshabank.up.railway.app/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@banking.local","password":"Demo@12345"}'
```

Response:

```json
{
  "token": "<jwt>",
  "tokenType": "Bearer",
  "id": 1,
  "name": "Demo User",
  "email": "demo@banking.local",
  "role": "USER"
}
```

Send the token on protected calls:

```http
Authorization: Bearer <jwt>
```

---

## Database Schema

### `users`

| Column | Type | Notes |
|---|---|---|
| `id` | BIGINT (PK) | Auto-increment |
| `name` | VARCHAR(100) | |
| `email` | VARCHAR(100) | Unique |
| `password_hash` | VARCHAR(100) | BCrypt hash (never plain text) |
| `role` | VARCHAR(20) | Defaults to `USER` |
| `created_at` | DATETIME | Set on insert |

### `accounts`

| Column | Type | Notes |
|---|---|---|
| `id` | BIGINT (PK) | Auto-increment |
| `account_number` | VARCHAR(20) | Unique, auto-generated |
| `customer_name` | VARCHAR(100) | |
| `email` | VARCHAR(100) | Unique |
| `phone` | VARCHAR(10) | |
| `account_type` | VARCHAR(20) | `SAVING` / `CURRENT` |
| `balance` | DECIMAL(19,2) | Defaults to `0` |
| `created_at` | DATETIME | Set on insert |

### `transactions`

| Column | Type | Notes |
|---|---|---|
| `id` | BIGINT (PK) | Auto-increment |
| `account_id` | BIGINT (FK) | → `accounts.id` |
| `transaction_type` | VARCHAR(20) | `DEPOSIT` / `WITHDRAW` / `TRANSFER_IN` / `TRANSFER_OUT` |
| `amount` | DECIMAL(19,2) | |
| `balance_after` | DECIMAL(19,2) | Balance after this transaction |
| `status` | VARCHAR(20) | e.g. `SUCCESS` |
| `description` | VARCHAR(255) | Optional text |
| `related_account_number` | VARCHAR(20) | The other side of a transfer |
| `created_at` | DATETIME | Set on insert |

`accounts` → `transactions` is a one-to-many relationship; deleting an account cascades to its transactions.

---

## Getting Started

### Prerequisites

- **Java 17+** and **Maven**
- **Node.js 18+** and **npm**
- **MySQL 8** (or use the H2 `dev` profile — see below)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/amanyadav21/Banking-Management.git
cd "Banking Management"
```

### 2. Run the backend

**Option A — MySQL (real setup)**

Make sure MySQL is running. The database `banking_db` is created automatically (`createDatabaseIfNotExist=true`). If your MySQL username/password differ from the defaults, update `backend/src/main/resources/application.properties` or set the environment variables:

```bash
cd backend
mvn spring-boot:run
```

Backend runs at **http://localhost:8081**.
(`8081` is the local default; the app reads `${PORT:8081}`, so Railway uses whatever `PORT` it provides.)

**Option B — H2 in-memory demo (no MySQL needed)**

```bash
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

Uses an in-memory H2 database (`spring.h2.console.enabled=true`). Data disappears when the app stops — handy for a quick demo.

### 3. Run the frontend

In a second terminal:

```bash
cd frontend
cp .env.example .env        # Windows: copy .env.example .env
npm install
npm run dev
```

Open **http://localhost:5173**.

The `.env` file should point at the local backend:

```env
VITE_API_URL=http://localhost:8081/api
```

---

## Environment Variables

### Backend (Railway / local)

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `8081` | Server port (Railway sets this automatically) |
| `DB_HOST` | `localhost` | MySQL host |
| `DB_PORT` | `3306` | MySQL port |
| `DB_NAME` | `banking_db` | Database name |
| `DB_USERNAME` | `root` | MySQL user |
| `DB_PASSWORD` | *(empty)* | MySQL password |
| `FRONTEND_URL` | `http://localhost:5173` | Allowed CORS origin(s), comma-separated |
| `JWT_SECRET` | dev fallback | JWT signing secret — **set a strong value in production** |
| `JWT_EXPIRATION_MS` | `86400000` | Token lifetime (24 hours) |

### Frontend (Vercel / local)

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Backend base URL including `/api`, e.g. `https://koshabank.up.railway.app/api` |

On the deployed site, if `VITE_API_URL` is missing or points at an old backend, the app falls back to the current Railway backend automatically. Local development always uses `http://localhost:8081/api`.

---

## Deployment

### Backend + MySQL → Railway

1. Create a project on [railway.com](https://railway.com).
2. Add a **MySQL** service.
3. Add a service from your GitHub repo, with **root directory = `backend`**. Railway builds with Maven using `pom.xml`.
4. Set these variables on the backend service (reference the MySQL service):

   ```
   DB_HOST     = ${{MySQL.MYSQLHOST}}
   DB_PORT     = ${{MySQL.MYSQLPORT}}
   DB_NAME     = ${{MySQL.MYSQLDATABASE}}
   DB_USERNAME = ${{MySQL.MYSQLUSER}}
   DB_PASSWORD = ${{MySQL.MYSQLPASSWORD}}
   FRONTEND_URL = https://koshabank.vercel.app
   JWT_SECRET   = <a long random string>
   ```

5. Generate a public domain — this is your API base, e.g. `https://koshabank.up.railway.app`. The healthcheck is `/api/health` (configured in `railway.toml`).

### Frontend → Vercel

1. Create a project on [vercel.com](https://vercel.com) and import the repo.
2. Set **Root Directory = `frontend`**.
3. Add environment variable:
   ```
   VITE_API_URL = https://koshabank.up.railway.app/api
   ```
4. Deploy. `vercel.json` rewrites all paths to `index.html`, so client-side routes like `/login` and `/accounts` work on direct refresh.
5. Make sure the backend's `FRONTEND_URL` contains your Vercel domain (comma-separate multiple origins).

---

## Security

- **Stateless JWT auth** — no server session; the client sends `Authorization: Bearer <token>` on every request.
- **BCrypt** password hashing — plain passwords are never stored.
- **Protected API** — only `/api/auth/**` and `/api/health` are public; everything else returns `401` without a valid token.
- **CORS allowlist** — origins come from `FRONTEND_URL`.
- **Input validation** — `@NotBlank`, `@Email`, `@Pattern`, `@Size` on request DTOs.
- **Central error handling** — `GlobalExceptionHandler` turns exceptions into clean JSON responses.
- **Atomic transfers** — `@Transactional` ensures both account updates commit or roll back together.
- **`BigDecimal` for money** — avoids floating-point rounding errors.

---

## Notes & Limitations

- This is a **demo / educational** project, not a production bank. Do not use real credentials or money.
- All authenticated users currently share the same banking dataset in the demo deployment — there is no per-user account ownership yet.
- The `dev` profile uses an in-memory H2 database and resets on restart.
- If you rename the Vercel project, update `FRONTEND_URL` on Railway so CORS keeps working.

---

### Related docs

- [`INTERVIEW-NOTES.md`](INTERVIEW-NOTES.md) — walkthrough, demo script, and architecture explanations.

**Author:** [Aman Kumar](https://github.com/amanyadav21)
