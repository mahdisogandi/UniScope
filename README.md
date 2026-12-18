# UniScope

**A Centralized Technical Information Management Platform for University Microservices**

UniScope is a web-based platform designed to collect, organize, and manage technical information about the services of a University Management System.

The primary goal is to establish a centralized source of technical information to simplify service integration, infrastructure planning, containerization, and deployment.

---

## 🎯 Project Objectives

- Centralize technical information from all project services.
- Provide dedicated access for each service's Team Lead.
- Prevent unauthorized access to service information.
- Establish a reliable technical reference for integration planning.
- Simplify Docker configuration and deployment preparation.
- Provide an administrative dashboard for reviewing and managing submitted information.

## 🧩 Supported Services

UniScope currently covers seven active services:

|   # | Service                   |
| --: | ------------------------- |
|   1 | Identity Service          |
|   2 | Academic Service          |
|   3 | Enrollment Service        |
|   4 | Scheduling Service        |
|   5 | Education Records Service |
|   6 | Academic Requests Service |
|   7 | Student Finance Service   |

Each active service has exactly one Team Lead, and each Team Lead is responsible for one service.

> Exam Management Service is currently inactive and is not included in UniScope.

---

## 👥 User Roles

### Team Lead

Each Team Lead receives a unique, dedicated access code to authenticate with the platform.

After successful authentication, the Team Lead can access and submit technical information exclusively for their assigned service.

Key principles:

- Each service has exactly one active Team Lead.
- Each Team Lead has a unique access code.
- Previous access codes are deactivated when service ownership changes.
- Access permissions are validated on the server side.

### Administrator

The Administrator is responsible for managing submitted information and monitoring the status of all services.

Planned administrative capabilities include:

- Viewing technical information for all services.
- Monitoring submission and completion status.
- Reviewing Team Lead information.
- Managing access codes and permissions.
- Tracking submitted technical information.

---

## 📝 Technical Information Collection

The technical information form consists of seven sections:

| Section                                | Information                                                                              |
| -------------------------------------- | ---------------------------------------------------------------------------------------- |
| 1. Team and Service Information        | Service name, Team Lead, team members, GitHub usernames, and repository URL              |
| 2. Backend Technology                  | Programming language, versions, framework, package manager, and ORM                      |
| 3. Program Execution                   | Installation, development, build, and production commands, and internal application port |
| 4. Database and Dependencies           | Database type, version, ORM, migrations, and external dependencies                       |
| 5. API and Inter-service Communication | API Base Path, API port, health check, JWT, and service dependencies                     |
| 6. RabbitMQ                            | Event publishing, event consumption, required events, and additional notes               |
| 7. Docker and Deployment               | Dockerfile status, containerization, persistent volumes, and production requirements     |

The collected information will serve as a technical reference for coordinating service integration and deployment.

---

## 🏗️ Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- React Router
- React Hook Form
- Zod
- Lucide Icons
- Vazirmatn

### Backend and Infrastructure

- Supabase
- Supabase Edge Functions
- PostgreSQL
- Supabase Authentication

### Development Tools

- Node.js
- npm
- Docker
- Supabase CLI
- Git

---

## 🔐 Security Considerations

Security and access control are important design principles in UniScope.

The planned security measures include:

- Storing access codes as cryptographic hashes.
- Validating access codes on the server side.
- Never exposing secret keys in frontend code.
- Using Row Level Security (RLS) to protect database records.
- Restricting direct access to sensitive information.
- Handling sensitive authentication operations through Edge Functions.
- Implementing rate limiting for failed authentication attempts.

> Supabase secret keys must never be exposed in frontend code or committed to a public repository.

---

## 📁 Project Structure

The frontend follows a feature-based architecture to keep different application modules organized and maintainable.

```text
uniscope/
├── public/
├── src/
│   ├── components/
│   │   └── shared/
│   ├── features/
│   │   ├── landing/
│   │   │   ├── components/
│   │   │   └── pages/
│   │   ├── authentication/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── services/
│   │   │   └── types/
│   │   ├── team-form/
│   │   └── dashboard/
│   ├── hooks/
│   ├── lib/
│   ├── types/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── supabase/
│   ├── functions/
│   │   └── team-lead-login/
│   │       ├── deno.json
│   │       └── index.ts
│   ├── config.jsonc
│   └── README.md
│
├── components.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Docker
- Supabase CLI

### 1. Clone the Repository

```bash
git clone <repository-url>
cd uniscope
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Local Supabase

Make sure Docker is running, then execute:

```bash
npx supabase start
```

To check the status of local Supabase services:

```bash
npx supabase status
```

### 4. Serve the Edge Function

Open a separate terminal and run:

```bash
npx supabase functions serve team-lead-login
```

### 5. Start the Frontend

In another terminal, run:

```bash
npm run dev
```

Open the local Vite development URL in your browser:

```text
http://localhost:5173
```

---

## 🛠️ Development Commands

| Command                                        | Description                           |
| ---------------------------------------------- | ------------------------------------- |
| `npm run dev`                                  | Start the development server          |
| `npm run build`                                | Build the production application      |
| `npm run preview`                              | Preview the production build          |
| `npx supabase start`                           | Start the local Supabase stack        |
| `npx supabase stop`                            | Stop the local Supabase stack         |
| `npx supabase status`                          | Display local Supabase service status |
| `npx supabase functions serve team-lead-login` | Serve the login Edge Function locally |

---

## 🚀 Development Roadmap

- [x] Initialize React and TypeScript project.
- [x] Configure Tailwind CSS and shadcn/ui.
- [x] Design the landing page.
- [x] Design the Team Lead login page.
- [x] Establish feature-based project architecture.
- [x] Create the Supabase project.
- [x] Link the project with Supabase CLI.
- [x] Create the initial login Edge Function.
- [ ] Implement secure Team Lead authentication.
- [ ] Implement access code management.
- [ ] Develop the technical information form.
- [ ] Store submitted information in PostgreSQL.
- [ ] Implement the administrative dashboard.
- [ ] Configure database access policies and RLS.
- [ ] Perform integration and security testing.
- [ ] Prepare the application for deployment.

---

## 📌 Project Status

UniScope is currently in its initial development phase.

The frontend foundation, initial user interface, and Supabase project setup have been completed. Authentication, technical information submission, database integration, and the administrative dashboard are still under development.

---

## 📄 License

This project is developed as part of the University Management System academic project.
