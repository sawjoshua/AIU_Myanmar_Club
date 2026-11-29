# Our Place, Our Heritage: my Final Project

**Students:**
- Saw Joshua — Student ID: 202300311
- Saw Eh Thalay Htoo — Student ID: 202300150

**Community partner:** Myanmar Club

## What this project is
This website documents and celebrates the heritage of the AIU Myanmar Club
community for Myanmar students and the wider Asia-Pacific International
University community. It presents club history and aims, cultural traditions,
student leadership, community activities, cultural photographs, and ways to
participate while preserving the club's shared identity for future students.
The interface supports English and Burmese, with the selected language saved
in the browser.

## My SMAART mission
- Specific: Build an accessible, responsive heritage website for the AIU Myanmar Club.
- Measurable (my numbers): Complete all main sections—Home, About, Culture, Activities, and Join—and include club and cultural images.
- Achievable: Use the existing React, Vite, and Tailwind setup and the collected project images.
- Accountable (owner and date for each task): The student is responsible for adding final approved media and personal project details before each checkpoint.
- Relevant: The website preserves and shares Myanmar student culture while serving the wider AIU community.
- Time-bound: Complete implementation and review before the course project deadline.

## How to run it
This is a React + Vite + Tailwind project.

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build into dist/
npm run lint     # Oxlint
```

## Where things are
- `index.html`: Vite entry page
- `src/main.jsx`, `src/App.jsx`: React app (navigation, layout)
- `src/components/`: separate Home, About, Culture, Activities, Join, header, and footer components
- `src/index.css`: Tailwind import
- `public/`: favicon and icons
- `vite.config.js`, `package.json`, `.oxlintrc.json`: tooling
- `docs/`: decision log, cultural documentation, AI ledger, service and weekly logs, accessibility notes

## Rules for this repository
- Commit small and often, on different days, with clear messages.
- Everything for CP1 to CP4, Package and Defense lives in this one repository.
- Do not delete history. The commit history is part of your grade.

## Notes from the original Frontend-Project (React + Vite template)
This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).
