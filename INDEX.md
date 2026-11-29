# Medonix Frontend — Documentation Index

Master index for all documentation in the **Medonix Inventory Management System — Frontend** repository.

## Documentation Files

| File | Purpose |
|------|---------|
| [`README.md`](README.md) | Project overview, deploy commands |
| [`agent.md`](agent.md) | AI agent / developer coding conventions and guidelines |
| [`server.md`](server.md) | Server/API configuration, endpoints, auth, encryption |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | System architecture, layers, design patterns |
| [`PROJECT_STRUCTURE.md`](PROJECT_STRUCTURE.md) | Detailed directory and package structure |
| [`DEVELOPMENT.md`](DEVELOPMENT.md) | Development workflow, coding standards, git workflow |
| [`BUILD_EXE.md`](BUILD_EXE.md) | Build, package, and deployment instructions |
| [`BRIDGE_CONTRACT.md`](BRIDGE_CONTRACT.md) | Frontend–Backend API contract (endpoints, request/response) |
| [`design.md`](design.md) | Design decisions (UI/UX, database, calculations) |
| [`terminology.md`](terminology.md) | Glossary of domain terms used across the codebase |
| [`AGENTS.md`](AGENTS.md) | AI agent instructions (this repo) |

## Repo Relationship

The system consists of **two sibling repositories**:

| Repo | Path | Tech |
|------|------|------|
| Backend | `..\medonix_backend` | Spring Boot 3.2.4, Java 21, PostgreSQL, Flyway |
| Frontend | `..\medonix_frontend` | Angular 17, Bootstrap 5, Chart.js |

See the backend repo's `INDEX.md` for backend documentation.

## Quick Navigation

- **New to the project?** Start with `README.md` → `ARCHITECTURE.md`
- **AI agent / contributor?** Read `agent.md` first
- **Adding a feature?** See `DEVELOPMENT.md` and `BRIDGE_CONTRACT.md`
- **Deploying?** See `BUILD_EXE.md`
- **API details?** See `server.md` and `BRIDGE_CONTRACT.md`
