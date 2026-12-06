# Campus Research Matchmaker — Member 1 screens (24F-0713)

Screens (Member 2, written by Member 1 as cover): S-04 Home (/home), S-05 Explore (/explore), S-06 Project Details (/project/:id).
States via ?state= : S-04 default, empty, error, loading, offline; S-05 default, empty, error, sheet, loading, offline, filtered, closed; S-06 default, closed, missing, error, loading, offline, saved.

Screens: S-01 Splash + Log in, S-02 Register (University SSO), S-03 Onboarding ("Set up your profile"), S-10 Application Submitted.
Stack: Vite + React 19 + Tailwind CSS 3 + react-router-dom 7 (HashRouter) + lucide-react + Inter.

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in dist/

Demo login: ali.khan@university.edu.pk / Password1 (data is mock, stored in localStorage; no backend, no secrets).

## Routes
/ (S-01) · /register (S-02) · /onboarding (S-03) · /submitted (S-10). Home/Explore/My Applications/Profile are placeholders for other members' screens.

## Figma states for the demo video (`?state=`)
| Screen | States |
|---|---|
| S-01 `/#/?state=` | default, focused, validation, loading, wrong-password, disabled, offline |
| S-02 `/#/register?state=` | default, validation, loading, success, offline, discard |
| S-03 `/#/onboarding?state=` | default, uploading, uploaded, error, noskills |
| S-10 `/#/submitted?state=` | default, loading, offline |

## Design tokens
Figma variables are mapped to tailwind.config.js (primary #2B5BFF, secondary #0B7A75, background #F5F7FC, text #1B2438, error #C62828, etc.; spacing 4/8/12/16/24/32; radius 8/12/16).

## Known differences from Figma
- Log in is disabled while fields are empty.
- After 3 wrong passwords: "No attempts left. Try again later." (not designed in Figma).
- Logo recreated as SVG; password show/hide and language toggle not included.

## AI declaration
Design: Figma AI (logo, small S-10 fixes). Code: generated with Claude (Anthropic), reviewed and tested by the member.
