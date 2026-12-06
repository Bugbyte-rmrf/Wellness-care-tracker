# Contributing to Wellness Care Tracker

Thank you for your interest in contributing to Wellness Care Tracker.

This document explains how to set up the project, understand its structure, follow development standards, run tests, check code quality, and contribute safely.

## 1. About the Project

Wellness Care Tracker is an educational full-stack web application developed in alignment with United Nations Sustainable Development Goal 3 (SDG 3): Good Health and Well-being.

Its primary focus is SDG Target 3.4, which promotes mental health and well-being and the prevention and treatment of non-communicable diseases.

The application provides tools for users to:

- Register and log in securely.
- Browse wellness resources.
- Create and manage personal care plans.
- Submit and track support requests.
- Create and manage wellness session bookings.

Administrators can manage resources, review support requests, and manage bookings.

## 2. Project Structure

The project is organized as a monorepo:

```text
Wellness-care-tracker/
├── api/                  # NestJS backend
├── client/               # React frontend
├── docs/                 # Additional project documentation
├── README.md
├── DEPLOYMENT.md
└── CONTRIBUTIONS.md
```

### Backend

The `api/` directory contains:

- NestJS application modules and controllers.
- Services containing application logic.
- Data transfer objects (DTOs) for request validation.
- Prisma schema and database migrations.
- Authentication and authorization.
- Unit and end-to-end tests.
- Backend configuration and environment settings.

### Frontend

The `client/` directory contains:

- React pages and reusable components.
- Authentication context.
- API communication through Axios.
- Protected application routes.
- Tailwind CSS styling.
- Frontend configuration and build scripts.

## 3. Development Requirements

Before contributing, install:

- Node.js (a supported LTS version is recommended).
- npm.
- Git.
- Visual Studio Code or another suitable code editor.
- A PostgreSQL database, such as Neon.
- A GitHub account if you intend to submit changes through GitHub.

Check your installed versions:

```bash
node --version
npm --version
git --version
```

## 4. Setting Up the Project

### Step 1: Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd Wellness-care-tracker
```

Replace `YOUR_REPOSITORY_URL` with the actual repository URL.

### Step 2: Set up the backend

```bash
cd api
npm install
```

Create an `.env` file inside the `api/` directory.

Configure the required environment variables:

```env
DATABASE_URL="YOUR_POSTGRESQL_CONNECTION_STRING"
JWT_SECRET="YOUR_PRIVATE_RANDOM_SECRET"
```

Do not commit this file or share its contents.

Generate a secure JWT secret locally. For example, on Linux:

```bash
openssl rand -base64 32
```

Use the generated value for `JWT_SECRET`.

### Step 3: Generate the Prisma client

From the `api/` directory:

```bash
npx prisma generate --config prisma7.config.ts
```

### Step 4: Prepare the database

Apply existing migrations:

```bash
npx prisma migrate deploy --config prisma7.config.ts
```

For local development, use the migration workflow documented in the project README and Prisma documentation when changing the schema.

### Step 5: Start the backend

```bash
npm run start:dev
```

The backend should be available at:

```text
http://localhost:3000
```

### Step 6: Set up the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file in the `client/` directory:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

Vite normally serves the application at:

```text
http://localhost:5173
```

## 5. Development Guidelines

### General principles

Contributors should:

- Keep changes focused and understandable.
- Follow the existing project structure.
- Use clear, descriptive names.
- Avoid unnecessary dependencies.
- Avoid committing generated files, secrets, or local environment configuration.
- Test changes before submitting them.
- Update documentation when application behavior changes.
- Preserve existing functionality when introducing new features.

### Backend guidelines

The backend uses NestJS and TypeScript.

Follow these conventions:

- Keep HTTP request handling in controllers.
- Put business logic in services.
- Use DTOs to validate incoming request data.
- Use Prisma through the existing Prisma service.
- Use guards and role checks to protect restricted routes.
- Return only the user information needed by the frontend.
- Handle expected errors with appropriate NestJS exceptions.
- Keep database operations consistent with the existing service structure.

Do not place database passwords, JWT secrets, or other credentials in source code.

### Frontend guidelines

The frontend uses React, TypeScript, React Router, Axios, and Tailwind CSS.

Follow these conventions:

- Use reusable components where practical.
- Keep pages focused on their intended functionality.
- Use the existing authentication context.
- Use the configured Axios instance for API requests.
- Protect private and administrator routes.
- Display understandable loading and error states.
- Keep styling consistent with the existing interface.
- Handle API errors appropriately.

### Database guidelines

The application uses Prisma with PostgreSQL.

When modifying the database schema:

1. Update `api/prisma/schema.prisma`.
2. Create an appropriate migration using the project's configured Prisma setup.
3. Generate the Prisma client.
4. Update related services and DTOs.
5. Test the affected functionality.
6. Document any changes that affect setup or application behavior.

Never make undocumented production database changes.

## 6. Authentication and Authorization

The application uses JWT-based authentication.

The current roles are:

- `USER`: Can access personal wellness features and manage their own records.
- `ADMIN`: Has additional permissions for administrative operations.

Contributors must preserve these security rules:

- Passwords must be hashed before storage.
- Passwords must never be returned in API responses.
- Protected endpoints must require authentication.
- Administrator endpoints must enforce administrator authorization.
- Users must not be able to access or modify another user's private records.
- Incoming data must be validated.
- Authentication tokens and secrets must not be exposed in logs or responses.

Any change affecting authentication, authorization, or ownership checks should include appropriate tests.

## 7. Testing and Code Quality Requirements

The backend uses **Vitest**, not Jest.

The frontend uses **ESLint**, while the backend uses **Oxlint**.

Contributors should run relevant tests, lint checks, and production builds before submitting changes.

### 7.1 Backend unit tests

From the `api/` directory:

```bash
npm test -- --no-file-parallelism
```

This executes the backend unit test suite using Vitest.

### 7.2 Backend end-to-end tests

From the `api/` directory:

```bash
npm run test:e2e
```

This executes the HTTP-level end-to-end tests using the project's Vitest end-to-end configuration.

### 7.3 Backend lint

From the `api/` directory:

```bash
npm run lint
```

The backend uses Oxlint with type-aware checking.

This checks the backend source and test files for code-quality issues.

### 7.4 Frontend lint

From the `client/` directory:

```bash
npm run lint
```

The frontend uses ESLint to check the React and TypeScript code.

### 7.5 Backend production build

From the `api/` directory:

```bash
npm run build
```

This checks and builds the NestJS backend.

### 7.6 Frontend production build

From the `client/` directory:

```bash
npm run build
```

This runs the TypeScript build checks and creates the Vite production build.

### 7.7 Recommended verification workflow

Before submitting a contribution, run the checks relevant to your changes.

For a full project verification, use the following commands.

**Backend:**

```bash
cd api

npm test -- --no-file-parallelism
npm run test:e2e
npm run lint
npm run build
```

**Frontend:**

```bash
cd ../client

npm run lint
npm run build
```

### 7.8 Before submitting changes

Contributors should confirm:

- Relevant backend unit tests pass.
- Relevant end-to-end tests pass.
- Backend lint reports no errors.
- Frontend lint reports no errors.
- Backend production build succeeds.
- Frontend production build succeeds.
- No `.env` files or secrets are included in the changes.
- Documentation reflects any changed behavior.

**Testing note:** The current end-to-end suite uses an in-memory Prisma mock. It verifies application HTTP behavior, controllers, services, guards, and validation, but does not replace testing against a real PostgreSQL database.

## 8. Security and Privacy

Because this application concerns wellness, contributors should follow privacy-conscious development practices.

- Do not commit `.env` files.
- Do not publish API credentials or database connection strings.
- Do not store plain-text passwords.
- Do not expose private user records.
- Avoid collecting unnecessary personal or sensitive health information.
- Validate incoming user input appropriately.
- Do not include real personal information in test fixtures.
- Avoid logging passwords, authentication tokens, or sensitive information.
- Report security issues privately rather than publishing exploitable details.

## 9. Current Project Scope and Limitations

Contributors should understand the current implementation before extending it.

### Booking limitations

The booking functionality supports:

- Booking creation.
- Retrieval of personal bookings.
- Booking cancellation.
- Administrator booking status updates.
- Duplicate active booking protection for the same user and exact session date.

The current implementation does not provide:

- A separate session catalog.
- Session capacity management.
- Guaranteed prevention of simultaneous booking race conditions.

Do not describe booking capacity as implemented unless it has been added and tested.

### Wellness limitations

The application is an educational wellness management tool.

It does not:

- Diagnose medical or mental health conditions.
- Prescribe medication or treatment.
- Replace professional healthcare services.
- Provide emergency medical support.

### Future improvements

Possible future enhancements include:

- Daily wellness check-ins.
- Weekly wellness insights.
- Session capacity management.
- More comprehensive automated tests.
- Improved deployment monitoring and security.

Future improvements should not compromise the stability of existing functionality.

## 10. Suggested Contribution Workflow

For contributors using Git:

### Step 1: Create a branch

```bash
git checkout -b feature/short-description
```

Examples:

```bash
git checkout -b feature/wellness-checkins
git checkout -b fix/booking-validation
git checkout -b docs/update-setup-guide
```

### Step 2: Make your changes

Keep changes focused and avoid modifying unrelated files.

### Step 3: Run tests and quality checks

Run relevant backend tests, backend lint, frontend lint, and production builds.

### Step 4: Review your changes

```bash
git status
git diff
```

Check that:

- No secrets or `.env` files are included.
- No unrelated files were changed.
- Tests pass.
- Lint checks pass.
- Documentation reflects any changed behavior.

### Step 5: Commit your changes

```bash
git add .
git commit -m "Describe your change"
```

Use a clear commit message that explains the purpose of the change.

### Step 6: Push your branch

```bash
git push -u origin feature/short-description
```

Open a pull request on GitHub and describe:

- What changed.
- Why the change was needed.
- How it was tested.
- Whether lint checks and builds passed.
- Any known limitations.

## 11. Reporting Bugs and Requesting Features

When reporting a bug, include:

- A short description of the problem.
- Steps to reproduce it.
- Expected behavior.
- Actual behavior.
- Relevant error messages, with secrets and personal information removed.

For feature requests, explain the intended benefit and how the feature relates to the project's purpose.

## 12. Documentation

The project includes:

- `README.md` — project overview, installation, features, architecture, testing, and usage.
- `DEPLOYMENT.md` — deployment instructions for the backend and frontend.
- `CONTRIBUTIONS.md` — development and contribution guidelines.

Please update relevant documentation when introducing new features, changing setup procedures, modifying API behavior, or changing deployment requirements.

## 13. License and Acknowledgment

This project was developed as an educational capstone project.

Unless a separate license file specifies otherwise, contributors should seek permission from the project owner before redistributing or reusing project materials.

Thank you for helping improve Wellness Care Tracker.
