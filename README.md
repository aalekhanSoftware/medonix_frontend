# Medonix Frontend

Angular 17 frontend for the Medonix Inventory Management System. Consumes the Spring Boot backend REST API.

Deploy commands:

```bash
ng deploy --base-href "https://aalekhanSoftware.github.io/medonix_frontend/"

ng deploy --base-href "https://admin.medonixsurgitech.com/"

ng build --base-href "https://admin.medonixsurgitech.com/"
```

## Tech Stack

- **Angular 17.3** (TypeScript)
- **Bootstrap 5.3**, **FontAwesome 6**, **Chart.js**, **ngx-toastr**
- **crypto-js** (AES-256 encryption for localStorage and URL params)
- **Hybrid:** NgModules (older feature modules) + standalone components (newer screens)

## Quick Start

```bash
cd F:\aalekhan\medonix_frontend

# Install dependencies
npm install

# Dev server (http://localhost:4200)
npm start

# Production build (output to docs/)
npm run build
```

## Documentation

| File | Purpose |
|------|---------|
| `agent.md` | AI agent / developer coding conventions |
| `server.md` | Server/API config, endpoints, auth, encryption |
| `ARCHITECTURE.md` | System architecture, layers, design patterns |
| `PROJECT_STRUCTURE.md` | Directory and package structure |
| `DEVELOPMENT.md` | Development workflow, coding standards |
| `BUILD_EXE.md` | Build, package, deployment instructions |
| `BRIDGE_CONTRACT.md` | Frontend–Backend API contract |
| `design.md` | Design decisions (UI/UX, calculations) |
| `terminology.md` | Glossary of domain terms |
| `AGENTS.md` | AI agent instructions |
| `INDEX.md` | Master documentation index |

## Backend

The Spring Boot backend lives in the sibling repo: `F:\aalekhan\medonix_backend`

It runs on port 8080 by default. Configure `environment.apiUrl` to point to it.
