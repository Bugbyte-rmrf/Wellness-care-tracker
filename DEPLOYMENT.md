# Wellness Care Tracker — Deployment Guide

## 1. Introduction

This document explains how to deploy the Wellness Care Tracker application.

The application uses a separate frontend and backend:

- **Frontend:** React, TypeScript, Vite and Tailwind CSS, deployed on Vercel.
- **Backend:** NestJS and TypeScript, deployed on Render.
- **Database:** PostgreSQL hosted on Neon.
- **ORM:** Prisma 7.

The deployment process covers application configuration, environment variables, database migrations, hosting setup, security considerations and post-deployment testing.

## Live Deployment URLs

| Component | URL |
|---|---|
| Frontend (Vercel) | <https://wellness-care-tracker.vercel.app/> |
| Backend API (Render) | <https://wellness-care-tracker.onrender.com> |
| Resource API check | <https://wellness-care-tracker.onrender.com/resources> |

Use the backend API root as `VITE_API_URL`; do not include `/resources` in that environment variable because the frontend adds API paths itself.

---

## 2. Project Structure

The project uses a monorepo structure:

```text
Wellness-care-tracker/
│
├── api/
│   ├── prisma/
│   │   ├── migrations/
│   │   │   ├── 20261205080417_init/
│   │   │   │   └── migration.sql
│   │   │   └── migration_lock.toml
│   │   ├── schema.prisma
│   │   └── ...
│   │
│   ├── src/
│   ├── test/
│   ├── prisma7.config.ts
│   ├── package.json
│   ├── package-lock.json
│   └── .env
│
├── client/
│   ├── src/
│   ├── public/
│   ├── vercel.json
│   ├── vite.config.ts
│   ├── package.json
│   ├── package-lock.json
│   └── .env
│
├── docs/
├── .gitignore
├── .node-version
├── README.md
├── CONTRIBUTIONS.md
└── DEPLOYMENT.md
```

The backend and frontend are deployed independently.

---

## 3. Deployment Platforms

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | Neon PostgreSQL |
| Source control | GitHub |
| ORM | Prisma 7 |

### 3.1 Prerequisites

Before deployment, ensure that you have:

- A GitHub account.
- The project pushed to a GitHub repository.
- A Neon PostgreSQL database.
- A Render account.
- A Vercel account.
- Node.js 24.22.1 or a compatible Node.js 24 release.
- npm installed.

### 3.2 Node.js Version

The project uses a root-level `.node-version` file containing:

```text
24.22.1
```

This standardizes the intended Node.js runtime for deployment.

The local development environment used during the audit was Node.js 26.12.1 with npm 11.20.0. The application builds successfully locally, but the deployment environment is intended to use Node.js 24.22.1.

Select Node.js 24.x in Vercel and configure Node.js 24.22.1 for Render.

---

## 4. Database Configuration — Neon PostgreSQL

The application uses PostgreSQL hosted on Neon.

### 4.1 Database Environment Variable

The backend requires:

```env
DATABASE_URL=your_neon_postgresql_connection_string
```

The actual connection string must be obtained from the Neon dashboard.

Do not place the real connection string in this documentation or commit it to GitHub.

### 4.2 Prisma Configuration

The project uses Prisma 7.

The Prisma configuration file has a custom filename:

```text
api/prisma7.config.ts
```

Its current configuration is:

```typescript
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
```

**Important:** Always include the custom configuration filename when running Prisma CLI commands:

```bash
--config prisma7.config.ts
```

Do not assume the project uses the default `prisma.config.ts` filename.

### 4.3 Existing Migration

The project currently has one initial migration:

```text
prisma/migrations/20261205080417_init/migration.sql
```

The migration history was checked using:

```bash
npx prisma migrate status --config prisma7.config.ts
```

The database reported:

```text
1 migration found in prisma/migrations

Database schema is up to date!
```

This confirms that the existing migration has been applied to the Neon database used during the audit.

### 4.4 Generating Prisma Client

The Prisma Client generation command is:

```bash
npx prisma generate --config prisma7.config.ts
```

This command was executed successfully during the deployment audit.

The generated client was written to:

```text
api/src/generated/prisma
```

Do not upgrade Prisma to a new major version as part of this deployment. The project currently uses Prisma 7.10.1.

### 4.5 Production Database Migrations

For production, use:

```bash
npx prisma migrate deploy --config prisma7.config.ts
```

This applies existing pending migrations without creating new migrations.

Do not use `prisma migrate dev` as the production migration command.

Before applying production migrations:

1. Confirm that Render or the migration environment has the correct production `DATABASE_URL`.
2. Ensure the migration files have been committed and pushed to GitHub.
3. Confirm that the target database is the intended production database.
4. Ensure that a suitable database recovery or backup plan exists.

#### Render Free plan

Render's Free web services do not provide the paid-plan pre-deploy command facility.

For a Free deployment, apply migrations separately before the backend starts using the production database.

One approach is to run the migration command from the local project using the production database connection securely configured in `api/.env`.

```bash
cd api
npx prisma migrate deploy --config prisma7.config.ts
```

Afterward, restore your local development database configuration if you temporarily changed it.

Never commit the production connection string.

#### Render paid plan

If using a Render plan that supports pre-deploy commands, configure:

```bash
npx prisma migrate deploy --config prisma7.config.ts
```

as the pre-deploy command.

This allows pending migrations to be applied before the new application version is deployed.

Do not run both migration procedures unnecessarily.

---

## 5. Backend Deployment — Render

The backend is deployed as a Render Web Service.

### 5.1 Connect the GitHub Repository

1. Sign in to Render.
2. Select **New**.
3. Select **Web Service**.
4. Connect your GitHub account if necessary.
5. Select the Wellness Care Tracker repository.

### 5.2 Backend Service Configuration

Configure the service as follows:

| Setting | Value |
|---|---|
| Service type | Web Service |
| Runtime | Node |
| Root Directory | `api` |
| Node version | `24.22.1` |
| Build Command | `npm ci && npx prisma generate --config prisma7.config.ts && npm run build` |
| Start Command | `npm run start:prod` |

The build command performs three operations:

1. `npm ci` installs the exact dependencies from the backend lockfile.
2. `npx prisma generate --config prisma7.config.ts` generates Prisma Client.
3. `npm run build` compiles the NestJS application.

The production start command runs:

```bash
node dist/main
```

The existing npm script is:

```json
"start:prod": "node dist/main"
```

The backend listens on the port provided by the hosting platform:

```typescript
await app.listen(process.env.PORT ?? 3000);
```

This allows Render to provide its required application port.

### 5.3 Render Environment Variables

Configure the following environment variables in the Render dashboard.

| Variable | Description |
|---|---|
| `DATABASE_URL` | Production Neon PostgreSQL connection string |
| `JWT_SECRET` | Secret used to sign JWT authentication tokens |
| `CLIENT_URL` | Deployed Vercel frontend origin |
| `NODE_ENV` | `production` |

Example structure (use real values in Render, not these placeholders):

```env
DATABASE_URL=your_production_database_url
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=https://wellness-care-tracker.vercel.app
NODE_ENV=production
```

**Important Prisma build requirement:** The Prisma configuration reads `DATABASE_URL` through `env("DATABASE_URL")`. Therefore, configure `DATABASE_URL` in Render before the first build so that Prisma Client generation can load the configuration successfully.

Never share or commit the actual values.

### 5.4 CORS Configuration

The backend originally allowed only the local frontend origin:

```typescript
app.enableCors({
  origin: 'http://localhost:5173',
});
```

This was updated during the deployment audit to:

```typescript
app.enableCors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
});
```

This allows:

- Local development using `http://localhost:5173`.
- Production requests from the configured Vercel frontend URL.

After deploying the frontend, set `CLIENT_URL` in Render to the exact frontend origin.

For example:

```env
CLIENT_URL=https://wellness-care-tracker.vercel.app
```

Do not include a trailing slash.

If the Vercel domain changes, update this variable and redeploy or restart the backend service.

### 5.5 Backend Validation

After deployment:

1. Open the Render service dashboard.
2. Check that the deployment completed successfully.
3. Inspect the service logs for startup errors.
4. Confirm that the application starts without database or Prisma errors.
5. Test the backend using its deployed URL.

The API should be accessible at the Render service URL.

For example:

```text
https://wellness-care-tracker.onrender.com
```

The project does not currently define a dedicated health-check endpoint. Do not treat the root URL as a health endpoint unless one is added.

---

## 6. Frontend Deployment — Vercel

The frontend is deployed separately using Vercel.

### 6.1 Connect the GitHub Repository

1. Sign in to Vercel.
2. Select **Add New Project**.
3. Import the Wellness Care Tracker GitHub repository.
4. Configure the project settings.

### 6.2 Frontend Project Configuration

Use the following settings:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Root Directory | `client` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm ci` |
| Node.js Version | 24.x |

The frontend build command is:

```bash
npm run build
```

It runs:

```text
tsc -b && vite build
```

This checks and builds the TypeScript and React frontend before generating the production Vite output.

### 6.3 Frontend Environment Variable

The frontend requires:

```env
VITE_API_URL=https://wellness-care-tracker.onrender.com
```

Use the Render backend URL shown in the Live Deployment URLs section.

Configure this variable in the Vercel project settings under Environment Variables.

Use the variable for the production deployment environment.

The existing frontend Axios configuration is:

```typescript
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
});

export default api;
```

This allows the application to use:

- `http://localhost:3000` during local development when no production variable is provided.
- The Render backend URL when `VITE_API_URL` is configured in Vercel.

Vite environment variables are embedded into the frontend during the build. If the API URL changes, trigger a new Vercel deployment.

Do not put database credentials or JWT signing secrets in frontend environment variables.

### 6.4 React Router Configuration

The frontend uses React Router for navigation.

During the deployment audit, the following file was created:

```text
client/vercel.json
```

Its contents are:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

This rewrite ensures that direct navigation and page refreshes on application routes are served through the React application.

Examples include:

```text
/dashboard
/resources
/care-plans
/bookings
/admin
/admin/resources
/admin/bookings
```

Without the rewrite, refreshing a nested route may result in a Vercel 404.

### 6.5 Frontend Validation

After deployment:

1. Open the Vercel project dashboard.
2. Confirm that the deployment completed successfully.
3. Open the deployed frontend URL.
4. Test the landing page.
5. Refresh nested routes such as `/dashboard` and `/bookings`.
6. Confirm that the application can communicate with the Render backend.

---

## 7. Recommended Deployment Order

The frontend and backend depend on each other, so follow this order.

### Phase 1: Prepare GitHub

1. Review the changed files.
2. Confirm that environment files are not committed.
3. Confirm that `.node-version`, `client/vercel.json`, Prisma migrations and lockfiles are included.
4. Commit and push the deployment-ready project to GitHub.

### Phase 2: Deploy the Backend

1. Create the Render Web Service.
2. Set the root directory to `api`.
3. Configure Node.js 24.22.1.
4. Add `DATABASE_URL` and `JWT_SECRET`.
5. Add the appropriate `CLIENT_URL` value when the Vercel domain is known.
6. Add `NODE_ENV=production`.
7. Configure the build and start commands.
8. Apply production migrations using the appropriate Free or paid plan procedure.
9. Deploy and inspect the logs.
10. Copy the Render backend URL.

### Phase 3: Deploy the Frontend

1. Import the repository into Vercel.
2. Set the root directory to `client`.
3. Select Vite as the framework.
4. Configure Node.js 24.x.
5. Set the build command to `npm run build`.
6. Set the output directory to `dist`.
7. Add `VITE_API_URL` using the Render backend URL.
8. Deploy the frontend.
9. Copy the deployed Vercel frontend URL.

### Phase 4: Complete CORS Configuration

1. Return to the Render dashboard.
2. Set `CLIENT_URL` to the exact deployed Vercel frontend origin.
3. Save the environment variable.
4. Restart or redeploy the backend.
5. Test frontend-to-backend communication.

### Phase 5: Final Verification

Test the deployed application using the checklist in Section 10.

---

## 8. Security Considerations

The following security precautions apply to the deployment.

### 8.1 Environment Variables

The application uses environment variables for sensitive configuration.

Never commit:

- `DATABASE_URL`
- `JWT_SECRET`
- Production credentials
- Access tokens
- Private API keys

The root `.gitignore` contains:

```gitignore
# Dependencies
node_modules/

# Environment variables and secrets
.env
.env.*
!.env.example

# Build output
dist/
build/
coverage/

# Logs
*.log
npm-debug.log*

# Operating system
.DS_Store
Thumbs.db

# IDE
.vscode/*
!.vscode/extensions.json

# Test output
test-results/
playwright-report/

# Local databases
*.db
*.sqlite
```

This excludes environment files, dependencies and generated build output while allowing example environment files to be committed.

Before pushing to GitHub, verify that actual `.env` files are not tracked.

### 8.2 JWT Authentication

The backend uses JWT-based authentication.

The `JWT_SECRET` must be configured securely in Render.

Do not reuse publicly exposed secrets or commit the signing secret to source control.

### 8.3 Password Security

Passwords are hashed using `bcryptjs` before being stored.

Plain-text passwords are not stored in the database.

### 8.4 Role-Based Access

The backend enforces user and administrator access using JWT authentication and role-based guards.

Frontend route protection is an additional navigation safeguard; authorization must still be enforced by the backend.

### 8.5 CORS

The backend uses `CLIENT_URL` to configure the permitted frontend origin.

Avoid using unrestricted wildcard origins for the deployed application.

### 8.6 Wellness Disclaimer

The application is intended for educational wellness management.

It does not provide medical diagnosis or prescriptions and does not replace professional medical advice.

---

## 9. Deployment Limitations and Important Notes

The following limitations should be understood before presenting the application as a production service.

### 9.1 Booking Capacity

The booking implementation prevents duplicate active bookings by the same user for the exact same session date.

However, the current data model does not include a separate Session model or session capacity field.

Therefore:

- Duplicate booking protection is implemented.
- Session capacity enforcement is not implemented.
- Concurrent booking race conditions are not fully prevented.

Do not claim that the application currently enforces booking capacity.

### 9.2 Automated Testing

The backend end-to-end tests use an in-memory Prisma mock.

They test HTTP routes, controllers, services, guards, validation and application behavior, but they do not prove that every deployed database operation works against a real production database.

Production database connectivity must be checked separately after deployment.

### 9.3 Authentication Token Storage

The frontend currently stores the access token in local storage.

This is a straightforward implementation for the capstone project, but local storage can be exposed if an attacker exploits a cross-site scripting vulnerability.

### 9.4 Hosting Availability

The behavior and availability of the deployed application depend on the selected Render and Vercel plans.

In particular, Render Free services may experience cold starts or other plan-specific limitations.

---

## 10. Post-Deployment Testing Checklist

After deploying both services, complete the following checks.

### 10.1 Backend

- [ ] Render deployment completes successfully.
- [ ] Backend starts without errors.
- [ ] Database connection succeeds.
- [ ] Prisma Client is generated.
- [ ] Production migration status is correct.
- [ ] Public resource listing works.
- [ ] Resource details endpoint works.
- [ ] User registration works.
- [ ] User login works.
- [ ] JWT authentication works.
- [ ] Protected routes reject unauthenticated requests.
- [ ] Administrator-only routes reject ordinary users.

### 10.2 Frontend

- [ ] Vercel deployment completes successfully.
- [ ] Landing page loads.
- [ ] Login page loads.
- [ ] Registration page loads.
- [ ] Resources page loads.
- [ ] Dashboard loads after authentication.
- [ ] Care plans page works.
- [ ] Support requests page works.
- [ ] Bookings page works.
- [ ] Administrator pages are accessible to administrators.
- [ ] Direct navigation to nested routes works.
- [ ] Refreshing nested routes does not produce a Vercel 404.
- [ ] Frontend communicates with the deployed backend.
- [ ] CORS errors are absent.

### 10.3 Application Functionality

- [ ] Register a new test user.
- [ ] Log in with the test user.
- [ ] View available resources.
- [ ] Create a care plan.
- [ ] Edit and delete a care plan.
- [ ] Create a support request.
- [ ] View the user's support requests.
- [ ] Create a booking.
- [ ] Verify duplicate booking protection.
- [ ] Cancel a booking.
- [ ] Verify that an ordinary user cannot access administrator operations.
- [ ] Log in as an administrator.
- [ ] Test resource management.
- [ ] Test support request status management.
- [ ] Test booking status management.

Use test accounts and non-sensitive demonstration data.

---

## 11. Local Verification Commands

These commands were used during the deployment preparation and can be used for future checks.

### Backend

Navigate to:

```bash
cd ~/Desktop/Assignments/Documents/Wellness-care-tracker/api
```

Install dependencies:

```bash
npm ci
```

Generate Prisma Client:

```bash
npx prisma generate --config prisma7.config.ts
```

Check migration status:

```bash
npx prisma migrate status --config prisma7.config.ts
```

Run unit tests:

```bash
npm test -- --no-file-parallelism
```

Run end-to-end tests:

```bash
npm run test:e2e
```

Run lint:

```bash
npm run lint
```

Build the backend:

```bash
npm run build
```

### Frontend

Navigate to:

```bash
cd ~/Desktop/Assignments/Documents/Wellness-care-tracker/client
```

Install dependencies:

```bash
npm ci
```

Run lint:

```bash
npm run lint
```

Build the frontend:

```bash
npm run build
```

---

## 12. Verification Results Before Deployment

The following checks were reported successful during development and the deployment audit.

| Check | Result |
|---|---|
| Backend unit tests | Passed — 11 test files, 13 tests |
| Backend end-to-end tests | Passed |
| Backend build | Passed |
| Frontend build | Passed |
| Backend lint | Passed — 0 warnings and 0 errors across 60 files |
| Frontend lint | Completed without reported issues |
| Prisma Client generation | Passed |
| Prisma migration status | Database schema up to date |
| Production start script | Confirmed as `node dist/main` |
| Backend CORS configuration | Updated and build verified |
| Vercel routing configuration | Created and verified |
| Root `.gitignore` | Audited |
| Backend lockfile | Present |
| Frontend lockfile | Present |
| Node.js deployment version | Pinned to `24.22.1` |

These are pre-deployment verification results. They do not mean that the deployed Render and Vercel services have already been tested.

---

## 13. Deployment Status

At the time of writing, the following preparation work has been completed:

- Backend production start command verified.
- Backend build command established.
- Prisma 7 configuration verified.
- Prisma Client generation verified.
- Existing database migration verified.
- Production CORS configuration updated.
- Frontend API URL configuration verified.
- Vercel SPA rewrite created.
- Root Node.js version pinned.
- Backend and frontend lockfiles confirmed.
- Environment variable names audited.
- Git ignore configuration audited.

The following deployment activities remain:

- Push the final deployment-ready changes to GitHub.
- Create and configure the Render Web Service.
- Configure production environment variables.
- Apply production migrations.
- Deploy the backend.
- Create and configure the Vercel project.
- Deploy the frontend.
- Update the production CORS origin.
- Complete the post-deployment tests.

**Deployment status: Preparation completed; hosting deployment and live verification pending.**

---

## 14. Final Notes

This deployment guide should be updated whenever the hosting configuration, database setup, environment variables or deployment process changes.

Never publish production secrets in this document, source code, screenshots or GitHub commits.

The final deployment should be tested from the publicly accessible frontend rather than relying only on successful local builds and tests.