# Decision log

| Date | Choice | Options considered | Reason |
|---|---|---|---|
| 2026-11-21 | Store media in `public/assets/images/` | Media in `src/assets/` or `public/assets/images/` | Vite serves `public` files directly, keeping image paths stable and easy for a static heritage gallery |
| 2026-11-21 | Organize media by event or purpose | One mixed image folder or event-based folders | Event folders make club media easier to maintain, verify permissions for, and reuse |
| 2026-11-24 | Build all required page sections in the React app | Placeholder pages or complete anchored sections | Complete sections provide a consistent navigation experience and expose the cultural content without separate routing |

