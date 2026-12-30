# IntegrITy — Frontend

Web app for the IntegrITy Campus Lost & Found System. See the [general README](../README.md) for the project overview.

> [!NOTE]
> Under active development. Student/faculty and admin sign-in work, and protected member/admin layouts exist. Most portal feature pages are placeholders.

## Tech Stack

| Purpose | Technology |
| --- | --- |
| UI | React 19 |
| Language | TypeScript 6 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 |
| Routing | React Router 8 |
| Forms | React Hook Form |
| Icons | Lucide React |

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- The [backend](../backend/README.md) running on `http://localhost:3000`

### Run

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The backend only accepts requests from this address.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

> [!NOTE]
> `npm run preview` serves on a different port, so API calls are blocked by the backend's CORS setting.

## API Connection

The base URL is set in `src/config/api.ts`:

```ts
export const API_URL = "http://localhost:3000/api/v1";
```

It is not read from an environment variable. The backend's default port is `5000`, so set `PORT=3000` in `backend/.env`.

## Routes

| Path | Page |
| --- | --- |
| `/`, `/login` | Student and faculty sign-in |
| `/admin/login` | Admin sign-in |
| `/member` | Protected member portal for `STUDENT` and `FACULTY` |
| `/admin` | Protected admin portal for `ADMIN` |
| `*` | Not found |

The member and admin layouts provide additional nested routes. Most of those feature pages are placeholders.

## Sign-In Flow

1. The user enters a surname and school ID number.
2. The ID is sent as `idNumbers`; the backend uses the `FAC-` prefix to select the faculty login flow.
3. On a successful student or faculty login, the token and user details are saved and the app opens `/member`.
4. Admin sign-in uses email, school ID (`ADMIN-NNNN`), and password, then opens `/admin`.

| Role | ID format | Example |
| --- | --- | --- |
| Student | `NN-NNNN` | `25-0001` |
| Faculty | `FAC-NNNN` | `FAC-0001` |
| Admin | `ADMIN-NNNN` | `ADMIN-0001` |

## Session Persistence and Logout

- The student/faculty form's Remember Me control saves the session in `localStorage`; otherwise the session is saved in `sessionStorage`.
- Admin sign-in always saves the session in `sessionStorage`.
- `getSession()` reads either storage location, decodes the JWT payload, and removes the stored session when the token is expired or the stored data is invalid.
- Protected routes check the stored session and compare `user.role` with the roles allowed for that route.
- The sidebar logout action clears both storage locations and navigates to the appropriate login page.

## Project Structure

```text
frontend/
├── public/                  # Favicon
└── src/
    ├── assets/images/       # PLV logo
    ├── features/
    │   ├── auth/
    │   │   ├── components/  # Student/faculty and admin sign-in forms
    │   │   ├── pages/       # Login and Not Found
    │   │   └── services/    # API calls
    │   ├── components/ui/   # Shared sidebar and menu configuration
    │   ├── users/pages/     # Member portal pages
    │   └── admin/pages/     # Admin portal pages
    ├── routes/              # AppRoutes
    ├── app.tsx
    ├── index.css            # Tailwind theme and custom classes
    └── main.tsx
```

## Theme

Custom colors and fonts are defined in `src/index.css`.

| Token | Value |
| --- | --- |
| `integrity-blue` | `#17378a` |
| `integrity-blue-dark` | `#1a3979` |
| `integrity-blue-hover` | `#21498f` |
| `integrity-yellow` | `#ffc62f` |
| Font | Inter |

## Known Limitations

- `ProtectedRoute` trusts the locally stored session and checks its role and JWT expiry; it does not query the backend on every navigation.
- Admin sign-in does not offer a Remember Me option.
- Member and admin feature pages are mostly placeholders.
- The API URL is hard-coded and cannot be changed through a frontend environment variable.
- Login errors are displayed inline after the API call rejects.
- There are no automated tests.

## To Do

- [ ] Move the API URL to an environment variable
- [ ] Member portal pages
- [ ] Admin portal
