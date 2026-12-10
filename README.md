# Creative Universe Frontend

Frontend application for Creative Universe, an internal platform that connects creative operations, services, and workflows at PT Doran Sukses Indonesia.

This repository contains the application interface, reusable components, and design system implementation. The current development stage focuses on functional prototyping and interface validation.

## Technology Stack

| Layer | Technology |
| --- | --- |
| Application | Next.js, React, TypeScript |
| Design system | Adobe Spectrum 2, Spectrum AI |
| Accessibility | React Aria |
| Styling | Spectrum Style Macros, Tailwind CSS, CSS Modules |
| Build tooling | Webpack, Parcel Macros |
| Preview | Vercel |

## Getting Started

**Prerequisites:** Node.js, npm, and Git.

Clone the repository and install its dependencies:

```bash
git clone https://github.com/anjskurniawan/creative-universe-frontend.git frontend
cd frontend
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Development

| Command | Description |
| --- | --- |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript types |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build locally |

## Repository Structure

```text
frontend/
├── docs/           # Project, system, and feature documentation
├── public/         # Static assets
├── scripts/        # Build utilities
├── src/
│   ├── app/        # Routes, layouts, and application entry points
│   ├── components/ # Reusable interface components
│   └── providers/  # Shared application providers
├── AGENTS.md       # AI agent instructions
└── README.md
```

## Documentation

| Document | Description |
| --- | --- |
| [Project Context](docs/PROJECT_CONTEXT.md) | Scope, architecture, and repository ecosystem |
| [System Documentation](docs/system/) | Design and engineering standards |
| [Feature Documentation](docs/features/README.md) | Feature specifications and implementation context |
| [Decision Records](docs/decisions/README.md) | Approved design decisions and their history |
| [Agent Instructions](AGENTS.md) | Guidelines for AI-assisted development |

Read the project context and relevant system documentation before contributing.

## Deployment

Preview deployments use Vercel. Production release and deployment planning is documented in [Project Context](docs/PROJECT_CONTEXT.md).
