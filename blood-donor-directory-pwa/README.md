# Blood Donor Directory PWA

A beginner-friendly Progressive Web Application academic prototype.

## Features
- Register a donor using name, blood group, location and phone number
- Search by blood group
- Filter by city or area
- Display donor cards
- Delete user-added demo entries
- Store records in browser Local Storage
- Cache app files with a Service Worker for offline app-shell access
- Installable manifest and icons

## Technologies
HTML5, CSS3, JavaScript, Local Storage, Web App Manifest, Service Worker and Cache API.

## Run locally
A service worker requires HTTPS or localhost. Open this folder in VS Code, start a local server (for example, Live Server), and visit the localhost URL. Do not open index.html directly as a file.

## Publish using GitHub Pages
1. Create a repository named `blood-donor-directory-pwa`.
2. Upload all files in this folder to the repository root.
3. Open Settings > Pages.
4. Choose Deploy from a branch, select `main` and `/(root)`, then Save.
5. After deployment, the URL will be `https://YOUR-USERNAME.github.io/blood-donor-directory-pwa/`.

## Important limitations
This is a front-end academic demonstration. It uses browser Local Storage, not a secure shared database. Donor entries are only stored in the browser where they were entered. The sample records and phone numbers are fictional. Do not use real personal data in this demo. It does not verify donor eligibility, blood compatibility, current availability or medical suitability, and it is not an emergency service. A real deployment would need informed consent, secure backend storage, access controls, data protection, donor verification and coordination with licensed blood banks.
