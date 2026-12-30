# IntegrITy — Campus Lost & Found System

![Node.js](https://img.shields.io/badge/Node.js-20.19%2B%20or%2022.12%2B-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)
![Status](https://img.shields.io/badge/status-in%20development-orange)

**IntegrITy** is a Campus Lost & Found System for Pamantasan ng Lungsod ng Valenzuela (PLV). It aims to give students, faculty, and administrators one place to report lost items, log found items, and manage item claims.

> [!NOTE]
> This project is **under active development**. Authentication and protected member/admin layouts are implemented. Item reporting, claims, and most portal feature pages are not implemented yet.

## Documentation

| Document | What it covers |
| --- | --- |
| [Backend README](backend/README.md) | API setup, database, environment variables, endpoints |
| [Frontend README](frontend/README.md) | Web app setup, routes, project structure |

## Current Status

| Area | Backend | Frontend |
| --- | --- | --- |
| Student login | Done | Done |
| Faculty login | Done | Done; redirects to member portal |
| Admin registration, login, profile | Done | Done |
| Student and faculty registration | Done | Not started |
| Member portal | — | Protected layout, sidebar, and placeholder pages |
| Admin portal | — | Protected layout, sidebar, and placeholder pages |
| Lost and found reports | Database tables only | Not started |
| Claims | Database tables only | Not started |
| Image uploads | Configured, not used | Not started |

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, TypeScript, Vite 8, Tailwind CSS 4, React Router 8, React Hook Form |
| Backend | Node.js, TypeScript, Express 5, Zod |
| Database | MySQL 8 |
| Authentication | JSON Web Tokens, bcrypt (admin passwords) |

## How It Fits Together

```text
Browser  →  Frontend (Vite, :5173)  →  Backend API (Express, :3000)  →  MySQL
```

## Quick Start

**Requirements:** Node.js 20.19+ or 22.12+, npm, MySQL 8

```bash
git clone https://github.com/Jaayyd/PLV-Lost-and-Found.git
cd PLV-Lost-and-Found
```

**1. Backend**

Set up the database and `backend/.env` by following the [Backend README](backend/README.md#getting-started). Then:

```bash
cd backend
npm install
npm run dev
```

**2. Frontend** (in a second terminal, from the project root)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

> [!IMPORTANT]
> The frontend calls the API at `http://localhost:3000`, but the backend defaults to port `5000`. Set `PORT=3000` in `backend/.env`.

## Repository Structure

```text
PLV-Lost-and-Found/
├── backend/     # REST API and database scripts
├── frontend/    # React web app
└── README.md
```

## User Roles

| Role | How they sign in | How the account is created |
| --- | --- | --- |
| Admin | Email, admin number, password | Self-registration with a pre-approved admin number |
| Faculty | Surname and faculty number | Created by an admin |
| Student | Surname and student number | Created by an admin |

Student and faculty login is passwordless by design. Anyone who knows both values can sign in as that person.

## Roadmap

- [x] Database schema and backend foundation
- [x] Authentication and role-based authorization
- [x] Admin-managed student and faculty registration
- [x] Student and faculty sign-in page
- [x] Faculty redirect and protected routes in the frontend
- [x] Admin sign-in and protected admin portal layout
- [ ] Lost and found reports
- [ ] Claims and verification
- [ ] Image uploads
- [ ] Deployment

## License

Licensed under the [MIT License](backend/LICENSE).
