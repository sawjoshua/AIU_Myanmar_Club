# UI State and Speed Audit

**Audited:** 2026-12-03

## What the audit found

- The site is a static React/Vite app. Its activity, gallery, and schedule data are hard-coded; there is no remote data request that needs an app-level loading, empty, or fetch-error state.
- Before this update, images had no visible loading or failure fallback, and activity/gallery collections had no empty-state rendering. The contact form uses browser validation and opens a `mailto:` link; it does not submit to a service, so there is no server submission state to report.
- All local `/assets/` image paths referenced by the source resolved to files during the audit.

## Changes made

- Added image loading skeletons and accessible loading announcements, plus an image-load failure message, in [ImageWithState.jsx](../src/components/ImageWithState.jsx). Applied it to the site's content images and logo.
- Added empty messages for activity cards, photo galleries (including individual galleries), and the semester schedule. These branches are present but do not appear with the current non-empty hard-coded data.
- Added English and Burmese text for each state.

## Speed measurement

Measured the production build served by `vite preview` in the integrated browser, without CPU or network throttling. One fresh-page browser sample reported:

| Metric | Result |
|---|---:|
| Response start | 32 ms |
| DOMContentLoaded | 564 ms |
| Load event end | 567 ms |
| JavaScript bundle (gzip) | 85.78 KiB |
| CSS bundle (gzip) | 7.91 KiB |
| Initial resource transfers observed | 7,578,701 bytes (about 7.23 MiB) |

Most of that initial transfer was imagery: `bg1.png` (3,212,646 bytes) and `group_photo.png` (3,478,159 bytes). These local, unthrottled measurements are a lab snapshot, not a real-user or Lighthouse score. The image payload is the clearest speed concern for slower connections.

## Validation

- `npm run build` — passed.
- `npx oxlint src` — passed.
- Browser check — image loading state appeared on initial render; an intentionally failed football image displayed the localized error fallback in both the activity card and gallery.
