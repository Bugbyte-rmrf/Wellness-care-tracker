# Wellness Care Tracker

A web-based wellness management application developed in alignment with **United Nations Sustainable Development Goal 3 (SDG 3): Good Health and Well-being**, with particular emphasis on **Target 3.4**.

The application provides a centralized platform where users can explore wellness resources, manage personal care plans, submit support requests, and book wellness sessions. Administrators can manage resources, review support requests, and oversee bookings.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Problem Statement](#2-problem-statement)
3. [Project Objectives](#3-project-objectives)
4. [Key Features](#4-key-features)
5. [User Roles](#5-user-roles)
6. [Technology Stack](#6-technology-stack)
7. [System Architecture](#7-system-architecture)
8. [Project Structure](#8-project-structure)
9. [Prerequisites](#9-prerequisites)
10. [Installation and Setup](#10-installation-and-setup)
11. [Environment Variables](#11-environment-variables)
12. [Running the Application](#12-running-the-application)
13. [Application Usage](#13-application-usage)
14. [API Overview](#14-api-overview)
15. [Testing and Quality Checks](#15-testing-and-quality-checks)
16. [Production Build](#16-production-build)
17. [Deployment](#17-deployment)
18. [Security and Privacy](#18-security-and-privacy)
19. [Limitations](#19-limitations)
20. [Wellness Disclaimer](#20-wellness-disclaimer)
21. [SDG 3 Alignment](#21-sdg-3-alignment)
22. [Contributing](#22-contributing)

---

## 1. Project Overview

Wellness Care Tracker is a full-stack web application designed to support the organization and management of personal wellness activities.

It brings together wellness information, personal care planning, support requests, and session bookings in one application.

The system includes a user-facing interface and an administrator interface.

The project is developed as an educational capstone project.

### Screenshots

#### Application Homepage

![Wellness Care Tracker application homepage](docs/screenshots/App%20Homepage.png)

The homepage is publicly accessible and shows the application's navigation, welcome section, and published wellness resources. The live application is available at [https://wellness-care-tracker.vercel.app/](https://wellness-care-tracker.vercel.app/).

#### User Screenshots

| Account registration | Successful account registration |
|---|---|
| <img src="docs/screenshots/Account%20registration.png" alt="Account registration form" width="420"> | <img src="docs/screenshots/Successful%20account%20registration.png" alt="Successful account registration" width="420"> |

| Login form | Authenticated dashboard after login |
|---|---|
| <img src="docs/screenshots/Login%20Form.png" alt="Login form" width="420"> | <img src="docs/screenshots/Login%20Authenticated%20Dashboard.png" alt="Authenticated dashboard after login" width="420"> |

| User dashboard | Resources catalog |
|---|---|
| <img src="docs/screenshots/User%20Dashboard.png" alt="User dashboard" width="420"> | <img src="docs/screenshots/Resources%20Catalog.png" alt="Wellness resources catalog" width="420"> |

| Resource details | Care plans |
|---|---|
| <img src="docs/screenshots/Resources%20Details.png" alt="Wellness resource details" width="420"> | <img src="docs/screenshots/Care%20Plans.png" alt="Personal care plans" width="420"> |

| Support requests | User bookings |
|---|---|
| <img src="docs/screenshots/Support%20Requests.png" alt="User support requests" width="420"> | <img src="docs/screenshots/Bookings.png" alt="User bookings" width="420"> |

#### Administrator Screenshots

| Admin dashboard | Resource management |
|---|---|
| <img src="docs/screenshots/Admin%20Dashboard.png" alt="Administrator dashboard" width="420"> | <img src="docs/screenshots/Admin%20resource%20management.png" alt="Administrator resource management" width="420"> |

| Support requests: open | Support requests: in progress |
|---|---|
| <img src="docs/screenshots/Admin%20support%20management%20-%20OPEN.png" alt="Administrator support management with an open request" width="420"> | <img src="docs/screenshots/Admin%20Support%20Management%20-%20IN%20PROGRESS.png" alt="Administrator support management with a request in progress" width="420"> |

| Booking management: pending | Booking management: confirmed |
|---|---|
| <img src="docs/screenshots/Admin%20Booking%20Dashboard.png" alt="Administrator booking management with a pending booking and confirmation controls" width="420"> | <img src="docs/screenshots/Admin%20booking%20management%20-%20confirmed.png" alt="Administrator booking management after confirming a booking" width="420"> |

## 2. Problem Statement

Accessing and organizing wellness information and personal wellness activities can be difficult when information and services are spread across different platforms.

Users may need a convenient way to:

- Discover wellness information.
- Organize personal wellness goals.
- Keep track of care plans.
- Submit support requests.
- Manage wellness session bookings.

Wellness Care Tracker addresses these needs by providing a centralized digital platform for basic wellness management.

## 3. Project Objectives

The main objectives are to:

1. Provide a centralized wellness resource catalog.
2. Allow users to create and manage personal care plans.
3. Provide a support request system.
4. Enable users to create, view, and cancel wellness bookings.
5. Provide administrative tools for managing resources, support requests, and bookings.
6. Implement secure authentication and role-based authorization.
7. Demonstrate full-stack application development using modern web technologies.

## 4. Key Features

### User authentication

- User registration.
- User login.
- Password hashing.
- JWT-based authentication.
- Protected application routes.
- User and administrator roles.

### Wellness resource catalog

- Browse wellness resources.
- View individual resource details.
- Search resources.
- Filter resources by category.
- Paginated resource listing.
- Administrator resource creation, editing, and deletion.

### Personal care plans

- Create personal care plans.
- View personal care plans.
- Edit existing plans.
- Delete plans.
- Associate plans with the authenticated user.

### Support requests

- Submit support requests.
- View personal support requests.
- Retrieve individual requests.
- Administrator access to submitted requests.
- Administrator status updates.

### Wellness bookings

- Create wellness session bookings.
- View personal bookings.
- Retrieve individual bookings.
- Cancel bookings.
- Administrator booking status management.
- Duplicate active booking protection for the same user and exact session date.

### Administrator dashboard

- Access administrator-only functionality.
- Manage wellness resources.
- Review support requests.
- Update support request statuses.
- View bookings.
- Update booking statuses.

## 5. User Roles

| Role | Permissions |
|---|---|
| USER | Browse resources, manage personal care plans, submit support requests, and manage personal bookings. |
| ADMIN | Access user functionality and additional resource, support request, and booking management features. |

Administrator operations are protected through backend authentication and role-based authorization.

## 6. Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS v4
- React Router
- Axios
- Context API

### Backend

- Node.js
- NestJS
- TypeScript
- Prisma ORM v7
- PostgreSQL
- JWT authentication
- bcryptjs password hashing
- class-validator
- class-transformer

### Testing and code quality

- Vitest
- Supertest
- ESLint
- Oxlint
- TypeScript compiler

### Database and hosting

- Neon PostgreSQL for hosted database infrastructure.
- Render for the backend: [https://wellness-care-tracker.onrender.com](https://wellness-care-tracker.onrender.com).
- Vercel for the frontend: [https://wellness-care-tracker.vercel.app/](https://wellness-care-tracker.vercel.app/).

## 7. System Architecture

The application follows a client-server architecture.

```text
User / Administrator
        |
        v
React Frontend
(Vite + TypeScript)
        |
        | HTTP requests
        | Axios + JWT
        v
NestJS Backend
        |
        | Controllers
        | Services
        | Guards
        | DTO Validation
        v
Prisma ORM
        |
        v
PostgreSQL Database
        |
        v
Neon
```

The frontend communicates with the backend through HTTP API endpoints.

The backend handles authentication, authorization, request validation, business logic, and database operations.

Prisma provides database access through the PostgreSQL database.

## 8. Project Structure

```text
Wellness-care-tracker/
│
├── api/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── auth/
│   │   ├── bookings/
│   │   ├── care-plans/
│   │   ├── resources/
│   │   ├── support-requests/
│   │   ├── prisma/
│   │   └── main.ts
│   ├── test/
│   ├── package.json
│   └── prisma7.config.ts
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── App.tsx
│   └── package.json
│
├── docs/
│
├── README.md
├── DEPLOYMENT.md
└── CONTRIBUTIONS.md
```

Some generated files and configuration files may not be shown in this simplified structure.

## 9. Prerequisites

Before installing the project, ensure you have:

- Node.js (a supported LTS version is recommended).
- npm.
- Git.
- A PostgreSQL database.
- Visual Studio Code or another suitable code editor.
- A GitHub account for repository hosting, if required.

Verify your installations:

```bash
node --version
npm --version
git --version
```

## 10. Installation and Setup

### Step 1: Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd Wellness-care-tracker
```

Replace `YOUR_REPOSITORY_URL` with the actual GitHub repository URL.

### Step 2: Install backend dependencies

```bash
cd api
npm ci
```

### Step 3: Configure backend environment variables

Create a `.env` file inside the `api/` directory.

Add:

```env
DATABASE_URL="YOUR_POSTGRESQL_CONNECTION_STRING"
JWT_SECRET="YOUR_PRIVATE_RANDOM_SECRET"
CLIENT_URL=http://localhost:5173
```

For local development, keep `CLIENT_URL` set to `http://localhost:5173`. Replace the database and JWT placeholders with private values. `NODE_ENV` is optional for local development.

Never commit `.env` files or share database credentials and JWT secrets.

Generate a secure random JWT secret on Linux using:

```bash
openssl rand -base64 32
```

### Step 4: Generate the Prisma client

From the `api/` directory:

```bash
npx prisma generate --config prisma7.config.ts
```

### Step 5: Apply database migrations

```bash
npx prisma migrate deploy --config prisma7.config.ts
```

This applies existing migrations to the configured database.

### Step 6: Install frontend dependencies

Open another terminal and navigate to the frontend:

```bash
cd client
npm ci
```

### Step 7: Configure frontend environment variables

Create a `.env` file inside the `client/` directory:

```env
VITE_API_URL=http://localhost:3000
```

The frontend uses this value to connect to the backend.

## 11. Environment Variables

### Backend: `api/.env`

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL database connection string. |
| `JWT_SECRET` | Secret used to sign and verify authentication tokens. |
| `CLIENT_URL` | Frontend origin allowed by CORS. Use `http://localhost:5173` locally and the Vercel origin in production. |
| `NODE_ENV` | Optional environment label, typically `production` on Render. |

### Frontend: `client/.env`

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Base URL of the backend API, without an endpoint such as `/resources`. |

Do not publish secrets or commit environment files to Git.

For production deployment, configure environment variables through the hosting provider's environment settings.

## 12. Running the Application

The frontend and backend run independently during development.

### Start the backend

From the `api/` directory:

```bash
npm run start:dev
```

The backend is expected to run at:

```text
http://localhost:3000
```

### Start the frontend

From the `client/` directory:

```bash
npm run dev
```

Vite normally makes the frontend available at:

```text
http://localhost:5173
```

Open the frontend URL in your browser.

## 13. Application Usage

### For ordinary users

1. Register an account.
2. Log in.
3. Browse wellness resources.
4. Open individual resource details.
5. Create and manage personal care plans.
6. Submit support requests.
7. Create and manage wellness bookings.

### For administrators

Administrators can additionally:

1. Access the administrator dashboard.
2. Create, edit, and delete wellness resources.
3. View submitted support requests.
4. Update support request statuses.
5. Review bookings.
6. Update booking statuses.

Administrator access is determined by the user's role on the backend.

## 14. API Overview

The backend exposes REST API endpoints.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Register a user. |
| POST | `/auth/login` | Authenticate a user. |
| GET | `/auth/me` | Retrieve the authenticated user's profile. |
| GET | `/resources` | List wellness resources. |
| GET | `/resources/:id` | Retrieve resource details. |
| POST | `/resources` | Create a resource (admin). |
| PATCH | `/resources/:id` | Update a resource (admin). |
| DELETE | `/resources/:id` | Delete a resource (admin). |
| POST | `/care-plans` | Create a care plan. |
| GET | `/care-plans` | List personal care plans. |
| GET | `/care-plans/:id` | Retrieve a care plan. |
| PATCH | `/care-plans/:id` | Update a care plan. |
| DELETE | `/care-plans/:id` | Delete a care plan. |
| POST | `/support-requests` | Submit a support request. |
| GET | `/support-requests/my` | List personal support requests. |
| GET | `/support-requests/:id` | Retrieve a support request. |
| GET | `/support-requests` | List all support requests (admin). |
| PATCH | `/support-requests/:id/status` | Update request status (admin). |
| POST | `/bookings` | Create a booking. |
| GET | `/bookings` | List personal bookings. |
| GET | `/bookings/:id` | Retrieve a booking. |
| DELETE | `/bookings/:id` | Cancel a booking. |
| GET | `/bookings/admin/all` | List all bookings (admin). |
| PATCH | `/bookings/:id` | Update booking status (admin). |

Protected endpoints require a valid bearer token.

## 15. Testing and Quality Checks

The project uses Vitest for backend automated tests.

It also uses Supertest for HTTP-level end-to-end tests.

### Backend unit tests

From the `api/` directory:

```bash
npm test -- --no-file-parallelism
```

### Backend end-to-end tests

```bash
npm run test:e2e
```

### Backend lint

```bash
npm run lint
```

The backend uses Oxlint.

### Frontend lint

From the `client/` directory:

```bash
npm run lint
```

The frontend uses ESLint.

### Backend build

```bash
npm run build
```

### Frontend build

```bash
npm run build
```

### Verified project checks

The following checks have been completed successfully during development:

| Check | Result |
|---|---|
| Backend unit tests | Passed: 11 test files and 13 tests. |
| Backend end-to-end tests | Passed. |
| Backend build | Successful. |
| Frontend build | Successful. |
| Backend lint | Passed: 0 warnings and 0 errors across 60 files. |
| Frontend lint | Completed without reported issues. |

**Testing note:** The current end-to-end test suite uses an in-memory Prisma mock. It verifies application HTTP behavior, controllers, services, guards, and validation, but does not replace testing against a real PostgreSQL database.

## 16. Production Build

Before deployment, build both applications.

### Backend

```bash
cd api
npm run build
```

### Frontend

```bash
cd client
npm run build
```

The frontend production build is generated in:

```text
client/dist/
```

The backend production output is generated in its configured build output directory.

## 17. Deployment

The live hosting architecture is:

| Component | Hosting | Live URL |
|---|---|---|
| Frontend | Vercel | [https://wellness-care-tracker.vercel.app/](https://wellness-care-tracker.vercel.app/) |
| Backend | Render | [https://wellness-care-tracker.onrender.com](https://wellness-care-tracker.onrender.com) |
| Database | Neon PostgreSQL | Production database connection configured through `DATABASE_URL` |

Deployment instructions, production environment variables, CORS configuration, database migration steps, and verification procedures are documented in:

**[DEPLOYMENT.md](DEPLOYMENT.md)**

The live frontend communicates with the deployed backend through `VITE_API_URL`. The backend checks `DATABASE_URL`, `JWT_SECRET`, and `CLIENT_URL` at runtime.

## 18. Security and Privacy

The application includes several basic security measures:

- Password hashing using bcryptjs.
- JWT-based authentication.
- Role-based authorization.
- Protected backend routes.
- Request validation using DTOs.
- User ownership checks for personal records.
- Environment-based storage of credentials and secrets.

Additional security considerations:

- Never commit `.env` files.
- Never expose database credentials.
- Do not return password hashes in API responses.
- Avoid collecting unnecessary sensitive health information.
- Use HTTPS for production deployments.
- Review authentication and authorization changes carefully.

JWT tokens are currently stored in browser local storage by the frontend. This is a straightforward implementation for the educational project, but it requires careful protection against cross-site scripting vulnerabilities.

## 19. Limitations

The application provides basic wellness management functionality and has several known limitations.

### Booking limitations

The current booking implementation supports booking creation, retrieval, cancellation, administrator status updates, and duplicate active booking protection for the same user and exact session date.

It does not currently implement:

- A separate session catalog.
- Session capacity management.
- Guaranteed protection against simultaneous booking race conditions.

### Other limitations

- The application does not provide medical diagnosis.
- The application does not prescribe treatments or medication.
- The application does not provide emergency healthcare services.
- Automated testing does not replace testing in a production-like database environment.

## 20. Wellness Disclaimer

Wellness Care Tracker is an educational wellness management application.

It is intended to support the organization of general wellness information and personal wellness activities.

It is not a medical or mental healthcare service and does not provide diagnosis, prescriptions, or professional treatment.

Users should consult qualified healthcare professionals for medical concerns. The application must not be used as a substitute for professional healthcare or emergency assistance.

## 21. SDG 3 Alignment

This project supports **United Nations Sustainable Development Goal 3: Good Health and Well-being**.

Its primary alignment is with **Target 3.4**, which focuses on reducing premature mortality from non-communicable diseases and promoting mental health and well-being.

The project contributes through:

- Access to general wellness information.
- Personal wellness planning.
- Organization of wellness activities.
- Support request management.
- Access to a centralized wellness management platform.

The application is an educational contribution to the broader goal of promoting health and well-being.

## 22. Contributing

Contributions and improvements should follow the project's development guidelines.

Refer to:

**[CONTRIBUTIONS.md](CONTRIBUTIONS.md)**

This document explains project setup, coding practices, testing requirements, Git workflow, and contribution guidelines.

---

**Project:** Wellness Care Tracker

**Project type:** Full-stack web application

**Focus:** SDG 3 – Good Health and Well-being

**Primary target:** SDG 3.4
**Status:** Core application implemented and live on Vercel and Render; documentation and final presentation verification ongoing.