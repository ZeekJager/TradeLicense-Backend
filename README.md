<div align="center">

<img src="docs/screenshots/banner.png" alt="TradeLicense: business licensing, minus the paperwork maze" width="100%" />

# TradeLicense

**A full-stack trade license workflow: apply, review, approve, issue and publicly verify business licenses.**

### [▶ Live demo: tradelicense.zekarias.tech](https://tradelicense.zekarias.tech)

<sub>Sign in with any one-click demo role. The API runs on a free tier that sleeps when idle, so the first request can take about a minute; demo data resets when it wakes.</sub>

[![CI](https://github.com/ZeekJager/TradeLicense-Backend/actions/workflows/ci.yml/badge.svg)](https://github.com/ZeekJager/TradeLicense-Backend/actions/workflows/ci.yml)
![Java](https://img.shields.io/badge/Java-17-ED8B00?logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4-6DB33F?logo=springboot&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-RTK%20Query-764ABC?logo=redux&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-compose-2496ED?logo=docker&logoColor=white)

[![GitHub: ZeekJager](https://img.shields.io/badge/GitHub-ZeekJager-181717?logo=github&logoColor=white)](https://github.com/ZeekJager)
[![Portfolio: zekarias.tech](https://img.shields.io/badge/Portfolio-zekarias.tech-0b2a4a?logo=googlechrome&logoColor=white)](https://www.zekarias.tech/projects/tradelicense)

</div>

---

## Overview

Getting a business license usually means paper forms, a queue at the office and no way to see where your file is.
TradeLicense models that process as software. A **customer** applies and uploads the required documents and a bank slip.
A **reviewer** inspects every file. An **approver** issues a numbered license. Anyone can then **verify** that license
by ID on a public page.

The backend is a **Spring Boot** service with a **domain-driven, hexagonal** design: aggregates, value objects, domain
events, and command and query handlers behind repository ports. The frontend is a **React + TypeScript** app using
**Redux Toolkit Query**, with a separate workspace for each role.

## Features

| | |
|---|---|
| 🧾 **Guided applications** | A four-step wizard: details → documents → payment → submit, with a live status panel |
| 🔍 **Document inspection** | Reviewers preview and download every upload, then accept, reject or return it for adjustment |
| ✅ **Two-stage approval** | Approvers issue the license or send it back for re-review, so no single person pushes a license through |
| 💳 **Payment settlement** | Fees are set per license type; the bank slip is stored as its own settlement record |
| 🕓 **Audit timeline** | Every transition is recorded with actor, status and comment, and shown as a timeline |
| 🪪 **Public verification** | `/verify` shows holder, type, commodity, status and validity for any license ID |
| ♻️ **License lifecycle** | Customers can update, renew or cancel licenses after issue |
| 🛠️ **Administration** | User and role management, configurable license types and required documents, status metrics, CSV export |
| 🔐 **Role-based security** | Stateless bearer tokens; route-level role rules plus per-application ownership checks |

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/login.png" alt="Sign-in page with one-click demo roles" /><br/><sub><b>Sign in</b>: one-click demo roles</sub></td>
    <td width="50%"><img src="docs/screenshots/customer-dashboard.png" alt="Customer dashboard" /><br/><sub><b>Customer workspace</b>: metrics, quick actions, issued licenses</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/application-wizard.png" alt="Application wizard" /><br/><sub><b>Application wizard</b>: details → documents → payment → submit</sub></td>
    <td><img src="docs/screenshots/reviewer.png" alt="Reviewer queue" /><br/><sub><b>Review queue</b>: inspect documents and payment evidence</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/approver.png" alt="Approver screen" /><br/><sub><b>Approvals</b>: issue a numbered license</sub></td>
    <td><img src="docs/screenshots/admin.png" alt="Admin dashboard" /><br/><sub><b>Administration</b>: status metrics, users, license types</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/verify.png" alt="Public license verification" /><br/><sub><b>Public verification</b>: certificate view for any license ID</sub></td>
    <td align="center"><img src="docs/screenshots/mobile.png" alt="Mobile landing page" width="45%" /><br/><sub><b>Mobile</b>: fully responsive layout</sub></td>
  </tr>
</table>

<details>
<summary><b>Full landing page</b> (click to expand)</summary>
<br/>
<img src="docs/screenshots/landing.png" alt="Full landing page" width="80%" />
</details>

## Quick start

### Option 1: Docker (one command)

```bash
docker compose up --build
```

Open **http://localhost:3000**. The API is also exposed on `http://localhost:8080`.

### Option 2: run locally

Requirements: **Java 17+** and **Node 20+**.

```bash
# 1. API on :8080 (in-memory H2 database, seeded demo users)
./mvnw spring-boot:run

# 2. Web app on :5173 (proxies /api to :8080)
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**.

> If port 8080 is busy, start the API with `--server.port=8095` and put `VITE_API_PROXY=http://localhost:8095`
> in `frontend/.env.local`.

### Demo accounts

Every demo account uses the password **`password`**. The login page also has one-click buttons for each role.

| Role | Email | What to try |
|---|---|---|
| Customer | `customer@tradelicense.test` | Create an application, upload documents and a bank slip, submit |
| Reviewer | `reviewer@tradelicense.test` | Open the queue, preview files, accept or return for adjustment |
| Approver | `approver@tradelicense.test` | Issue the license, then copy its ID into **Verify** |
| Admin | `admin@tradelicense.test` | View status metrics, manage users and license types, export CSV |

> The database is in-memory, so data resets whenever the API restarts.

## Architecture

```mermaid
flowchart LR
    subgraph Web["React SPA (Vite + TS)"]
        Pages["Role workspaces<br/>customer · reviewer · approver · admin"] --> RTK["RTK Query API slices"]
    end
    RTK -- "REST / JSON + Bearer token" --> Ctl
    subgraph API["Spring Boot API"]
        Ctl["presentation<br/>controllers · DTOs"] --> App["application<br/>commands · queries · validators"]
        App --> Dom["domain<br/>aggregates · value objects · events"]
        App --> Ports["repository ports"]
        Infra["infrastructure<br/>JPA adapters · security · file storage"] -. implements .-> Ports
    end
    Infra --> DB[("H2 / JPA")]
    Infra --> Files[("uploads/")]
```

```
src/main/java/com/trade/tradelicense
├── domain/           # TradeLicenseApplication & TradeLicense aggregates, 28 value objects, domain events
├── application/      # command/query handlers, validators, repository ports, Result type
├── infrastructure/   # Spring Data JPA adapters, token auth, access guard, file storage, audit log
└── presentation/     # REST controllers, request/response DTOs, exception mapping
frontend/src
├── pages/            # customer, reviewer, approver, admin, public pages
├── components/       # layout shell, UI kit (stepper, timeline, status badges, uploader…)
├── services/         # RTK Query endpoints per bounded area
└── features/auth/    # auth slice with persisted session
```

### Application lifecycle

```mermaid
stateDiagram-v2
    [*] --> DRAFT: customer creates
    DRAFT --> PENDING_REVIEW: documents + payment, submit
    PENDING_REVIEW --> PENDING_APPROVAL: reviewer accepts
    PENDING_REVIEW --> RETURNED_FOR_ADJUSTMENT: reviewer requests changes
    RETURNED_FOR_ADJUSTMENT --> PENDING_REVIEW: customer resubmits
    PENDING_REVIEW --> REJECTED: reviewer rejects
    PENDING_APPROVAL --> APPROVED: approver approves
    APPROVED --> LICENSE_ISSUED: license number generated
    PENDING_APPROVAL --> PENDING_REVIEW: approver sends for re-review
    PENDING_APPROVAL --> REJECTED: approver rejects
    DRAFT --> CANCELLED: customer cancels
```

## API reference

All endpoints are under `/api`. Every endpoint except login, register and license verification needs
`Authorization: Bearer <token>`.

| Area | Endpoints |
|---|---|
| **Auth** | `POST /auth/login` · `POST /auth/register` · `GET /auth/me` · `POST /auth/logout` |
| **Applications** | `GET /trade-license-applications` · `POST /trade-license-applications` · `GET /{id}` · `GET /{id}/timeline` · `POST /{id}/submit` · `POST /{id}/resubmit` · `POST /{id}/cancel` |
| **Files** | `POST /{id}/documents/upload` · `GET /{id}/documents` · `GET /{id}/documents/{fileId}/download` · `POST /{id}/payment/slip` · `GET /{id}/payment/slip[/download]` |
| **Review** | `GET /trade-license-reviews/pending` · `POST /trade-license-reviews/{id}` |
| **Approval** | `GET /trade-license-approvals/pending` · `POST /trade-license-approvals/{id}` |
| **Licenses** | `GET /trade-licenses/mine` · `GET /trade-licenses/verify/{licenseId}` *(public)* · `PATCH /trade-licenses/{id}` · `PATCH /{id}/renew` · `PATCH /{id}/cancel` |
| **Admin** | `GET/POST /admin/users` · `PUT /admin/users/{id}/role` · `GET /admin/applications/status-summary` · `GET/POST/PUT /admin/license-types` · `GET /admin/reports/applications.csv` |

## Testing

```bash
./mvnw test                         # backend: context, workflow validators, access guard
cd frontend && npx vitest run       # frontend: auth slice
```

CI runs both suites and a production frontend build on every push and pull request.

Regenerate the README screenshots (API and dev server running, with some demo data):

```bash
cd frontend && npm run screenshots  # Playwright → docs/screenshots
```

## Configuration

| Property / env var | Default | Purpose |
|---|---|---|
| `server.port` | `8080` | API port |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:*,http://127.0.0.1:*` | Origin patterns allowed to call the API |
| `spring.servlet.multipart.max-file-size` | `2MB` | Upload limit per file |
| `VITE_API_BASE_URL` (frontend) | `/api` | API base URL baked into the web build |
| `VITE_API_PROXY` (frontend dev) | `http://localhost:8080` | Where the Vite dev server proxies `/api` |

## Tech stack

**Backend:** Java 17 · Spring Boot 4 (Web MVC, Data JPA, Security, Validation) · H2 · Lombok · JUnit 5 + Mockito  
**Frontend:** React 18 · TypeScript · Vite · Redux Toolkit / RTK Query · React Router · Lucide icons · Vitest  
**Design:** Nordic public-service theme (navy and white, flag-yellow accents, Source Sans 3, WCAG-minded focus states)  
**Tooling:** Docker Compose · nginx · GitHub Actions · Playwright (screenshots)  
**Hosting:** web app on Vercel (forwards `/api`), Spring Boot API on Render via Docker (`render.yaml`)

## Author

Built by **[ZeekJager](https://github.com/ZeekJager)**. See the [case study on my portfolio](https://www.zekarias.tech/projects/tradelicense) and my other projects on [zekarias.tech](https://www.zekarias.tech) and [GitHub](https://github.com/ZeekJager?tab=repositories).
