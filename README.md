# ClientFlow CRM

ClientFlow CRM is a full-stack portfolio CRM for agencies, freelancers, and small businesses. It demonstrates a real SaaS dashboard workflow with authentication, role-aware data access, client management, sales opportunities, tasks, notes, dashboard metrics, PostgreSQL, Prisma, and a responsive React frontend.

## Project Goal

Build a professional full-stack application that is more than a basic CRUD demo and is ready to present on GitHub or LinkedIn as a senior full-stack portfolio project.

## Tech Stack

**Frontend**
- React, TypeScript, Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React

**Backend**
- Node.js, Express, TypeScript
- PostgreSQL 16
- Prisma ORM and migrations
- JWT authentication
- bcrypt password hashing
- dotenv, cors, helmet, morgan

**Local DevOps**
- Docker Compose for PostgreSQL

## Features

- Login and registration with JWT
- Protected routes and persisted auth state
- Role-aware access for `ADMIN` and `USER`
- Dashboard with live CRM metrics
- Client list with search, status filter, create, edit, delete, and detail view
- Client detail with related leads and timeline notes
- Lead pipeline management with stage updates
- Task management with pending/completed filters and overdue indicators
- Centralized API services and TypeScript types in the frontend
- Clean backend separation between routes, controllers, services, middleware, and config
- PostgreSQL schema with UUID primary keys and Prisma enums

## Project Structure

```text
crm-portfolio/
  frontend/
    src/
      components/
      context/
      pages/
      routes/
      services/
      types/
      utils/
  backend/
    prisma/
      migrations/
      schema.prisma
      seed.ts
    src/
      config/
      controllers/
      middlewares/
      routes/
      services/
      utils/
  docker-compose.yml
  README.md
```

## Local Setup

### 1. Start PostgreSQL

```bash
docker compose up -d
```

PostgreSQL runs on `localhost:5432` with:

```text
User: crm_user
Password: crm_password
Database: crm_db
```

### 2. Configure Backend Environment

Create or update `backend/.env`:

```env
DATABASE_URL="postgresql://crm_user:crm_password@localhost:5432/crm_db"
PORT=4000
NODE_ENV=development
JWT_SECRET=your_super_secret_key_change_this_in_production
JWT_EXPIRATION=7d
```

### 3. Install and Prepare Backend

```bash
cd backend
npm install
npx prisma migrate dev
npx prisma db seed
npm run dev
```

Backend URL:

```text
http://localhost:4000
```

Health check:

```text
GET http://localhost:4000/health
```

### 4. Install and Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Demo Credentials

```text
Admin
email: admin@clientflow.com
password: Admin12345

User
email: user@clientflow.com
password: User12345
```

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Clients

- `GET /api/clients`
- `GET /api/clients/:id`
- `POST /api/clients`
- `PUT /api/clients/:id`
- `DELETE /api/clients/:id`
- `POST /api/clients/:id/notes`

### Leads

- `GET /api/leads`
- `GET /api/leads/:id`
- `POST /api/leads`
- `PUT /api/leads/:id`
- `DELETE /api/leads/:id`

### Tasks

- `GET /api/tasks`
- `GET /api/tasks/:id`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

### Dashboard

- `GET /api/dashboard/stats`

## Database Models

- `User`: authentication, role, owned clients, assigned tasks
- `Client`: account/contact profile, status, source, notes, owner
- `Lead`: opportunity value, stage, probability, related client
- `Task`: due date, completion status, assigned user
- `Note`: timeline notes related to a client

Enums:

- `Role`: `ADMIN`, `USER`
- `ClientStatus`: `ACTIVE`, `INACTIVE`, `PROSPECT`
- `LeadStage`: `NEW`, `CONTACTED`, `PROPOSAL`, `NEGOTIATION`, `WON`, `LOST`

## Useful Commands

### Backend

```bash
npm run dev
npm run build
npm start
npm run prisma:migrate
npm run prisma:seed
npm run prisma:studio
```

### Frontend

```bash
npm run dev
npm run build
npm run preview
```

## Suggested Screenshots

- Login page
- Dashboard KPI cards
- Clients table with filters
- Client detail with notes and related leads
- Leads pipeline cards
- Task list with overdue state

## Roadmap

- Add stronger request validation with a schema library such as Zod
- Add pagination and sorting for clients, leads, and tasks
- Add note editing and deletion
- Add admin user management
- Add automated API and component tests
- Add deployment guides for Render, Railway, Vercel, or Fly.io

## Author

Built as a full-stack portfolio project for LinkedIn and GitHub.
