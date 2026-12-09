# MLAYA Website

MLAYA is an Android app for weather information and tourism planning in Tandag City, Surigao del Sur, Philippines. This website introduces the app, documents how to use it, and provides a Download Center and support resources for tourists and resort operators.

## What’s on the site

- **Features (`/features`)** — Explore weather radar, wind and wave forecasts, destination discovery, tourist arrival estimates, and offline access to retained data.
- **User Manual (`/docs`)** — Browse and search guides for the Android app.
- **Download Center (`/download`)** — Find Android release information, installation steps, compatibility requirements, and APK verification instructions.
- **Help Center (`/help`)** — Browse FAQs and troubleshoot common issues.

## Run locally

Use Node.js **20.19+ on the 20.x line or 22.12 and newer**, with npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build and preview

```sh
npm run build
npm run preview
```

Vite writes the production site to `dist/`. Open the URL printed by the preview command to check the production build locally.

## Project structure

The site uses React, TypeScript, Vite, and Tailwind CSS.

| Location | Contents |
| --- | --- |
| [`src/sDvR3AbcxX43d2bnRPoQrd.prototype/`](src/sDvR3AbcxX43d2bnRPoQrd.prototype/) | Site entry point and page routing |
| `src/*.frame/` | Page layouts and page-specific components |
| [`src/shared/components/`](src/shared/components/) | Reusable navigation, download, documentation, and support components |
| [`src/shared/config/`](src/shared/config/) | Site, navigation, release, and support settings |
| [`src/shared/data/`](src/shared/data/) | Guides, screenshots, FAQs, and other site content |

## Configure downloads, the manual, and support

- **Android releases** — Add the signed APK’s release metadata and approved HTTPS download URL to [`releases.ts`](src/shared/config/releases.ts). Include the SHA-256 checksum of the distributed file when available. The APK button is disabled until a current release with a valid HTTPS URL is configured.
- **Website and manual** — Set the public website URL in [`site.ts`](src/shared/config/site.ts) to enable the Download Center QR code. Set the hosted manual PDF URL and page count there as well.
- **Support** — Configure the public contact details in [`site.ts`](src/shared/config/site.ts) and the submission endpoint in [`support.ts`](src/shared/config/support.ts). With the default configuration, forms prepare text locally for users to copy or download.

## Design

The site was originally exported from a [Magic Patterns design](https://www.magicpatterns.com/os/cpHdKBT7mRreBxPdnRaAYf?file=sDvR3AbcxX43d2bnRPoQrd).
