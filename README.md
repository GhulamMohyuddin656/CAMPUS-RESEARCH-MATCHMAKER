# Campus Research Matchmaker – Phase 4 app (React)

CS3014 Applied HCI, Fall 2026. Mobile-first web app shown in a 360 × 800 phone frame (same size as the Figma frames).

## Run it

Needs Node.js 18 or newer.

```bash
npm install
npm run dev        # opens http://localhost:5173
```

Production build: `npm run build`, then `npm run preview`.

There is no back end yet. Data comes from `src/data/mock.json`, and the student's own changes (applications, withdrawals, shortlists, drafts) are kept in the browser's localStorage. To reset, clear site data in the browser.

No login is needed for the demo.

## Screens and routes

| Screen | Route | Built by |
|---|---|---|
| S-07 Apply to Project | `/projects/p1/apply` | Member 3 – Alyan Riaz (24F-0783) |
| S-11 My Applications | `/applications` | Member 3 – Alyan Riaz (24F-0783) |
| S-13 View Applicants (faculty) | `/faculty/applicants` | Member 3 – Alyan Riaz (24F-0783) |
| S-01 Splash + Log in | `/login` (start the demo here) | Member 1 – Ghulam Mohyuddin (24F-0713) |
| S-02 Register | `/register` | Member 1 |
| S-03 Onboarding | `/onboarding` | Member 1 |
| S-10 Application Submitted | `/submitted` | Member 1 |
| S-04 Home | `/` | Member 2 – M. Suleman (24F-0682) |
| S-05 Explore Projects | `/explore` | Member 2 |
| S-06 Project Details | `/projects/p1` | Member 2 |
| S-08 Faculty Dashboard | `/faculty` | Member 4 – Aitzaz Ali (24F-0711) |
| S-09 Create Research Posting | `/faculty/create` (edit: `/faculty/create?edit=p1`) | Member 4 – Aitzaz Ali (24F-0711) |
| S-12 Research Posting Published | `/faculty/published` | Member 4 – Aitzaz Ali (24F-0711) |
| App-wide states (5.2) | `/appwide/offline`, `/appwide/server-error`, `?state=session` on S-09, `?state=permission` on S-11, coach mark on first visit to S-08 | Member 4 – Aitzaz Ali (24F-0711) |

Only Profile is still a placeholder (`src/screens/Placeholder.jsx`). Members 1 and 2 use the design-system tokens prefixed `ds-` in `tailwind.config.js` and their shared components are in `src/components/ds/`.

Demo login for S-01: ali.khan@university.edu.pk / Password1. Extra demo states: S-01 `/login?state=wrong-password|offline|loading|validation`, S-02 `/register?state=validation|success|offline|discard`, S-03 `/onboarding?state=uploading|uploaded|error|noskills`, S-10 `/submitted?state=loading|offline`, S-04 `/?state=empty|error|loading|offline`, S-05 `/explore?state=empty|error|sheet|loading|offline|filtered|closed`, S-06 `/projects/p1?state=closed|missing|error|loading|offline|saved`.

Note: the mock data already has applications for p1, p2 and p3, so Apply shows "already applied" until the application is withdrawn in My Applications.

## Deploy (Vercel)
Import the GitHub repo, framework Vite, build `npm run build`, output `dist`. `vercel.json` rewrites all paths to index.html so routes work on refresh.

## Showing states in the demo

Add `?state=` to a route:

| Value | What you see |
|---|---|
| `loading` | Skeleton cards; "Slow connection – still loading…" banner after 1.5 s |
| `empty` | Empty state (no applications / no applicants) |
| `error` | Server error with "Try again" |
| `offline` | S-07: no-internet message (statement kept). S-11: cached statuses with offline banner |
| `duplicate` | S-07: "You have already applied to this project." |
| `session` | S-09: session-expired dialog on Publish (draft kept) |
| `permission` | S-11: "Notifications are blocked" banner |

The first-use tip on S-08 shows once; clear site data to see it again.

## Test login

No login in this build: the student is "Usman Ahmad (24F-0783)" and the professor is "Dr. Arshad" (mock data).

Example: `http://localhost:5173/applications?state=offline`

## Design tokens

All colours, type sizes and radii are in `tailwind.config.js` and match the "CRM Tokens" variables in Figma. Change a token there, and every screen follows.

## Credits

- Icons: Lucide (ISC licence), https://lucide.dev
- Font: Inter (SIL Open Font Licence), bundled via @fontsource/inter
- Built with React, Vite, Tailwind CSS, React Router
