# Creative Universe | UI/UX

Repository prototipe frontend fungsional untuk perancangan, pengembangan, dan validasi UI/UX Creative Universe.

Project Owner: Anjas Kurniawan.

## Getting Started

```bash
npm ci
npm run dev
```

Access: [localhost:3000](http://localhost:3000).

## Technology Stack

Next.js, React, TypeScript, Spectrum 2, Spectrum AI, React Aria, Tailwind CSS, CSS Modules, Webpack, dan Vercel.

## Repository Structure

```text
uiux/
├── docs/
├── public/
├── scripts/
├── src/
│   ├── app/
│   ├── components/
│   └── providers/
├── AGENTS.md
└── README.md
```

## Documentation

- [PROJECT_CONTEXT.md](docs/PROJECT_CONTEXT.md): Project scope, architecture, dan documentation map.
- [AGENTS.md](AGENTS.md): AI Agent instructions.
- [docs/](docs/): System standards dan feature documentation.

## Development Commands

| Command | Purpose |
|---|---|
| `npm ci` | Install dependencies |
| `npm run dev` | Development server |
| `npm run lint` | ESLint validation |
| `npx tsc --noEmit` | TypeScript validation |
| `npm run build` | Production build |
| `npm run start` | Production server |

## Deployment

Prototype deployment menggunakan Vercel.

Configuration: [vercel.json](vercel.json).
