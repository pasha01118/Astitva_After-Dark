# Astitva — After Dark Image Studio

T2I Image Generator Frontend UI built with Vite, TypeScript, and Tailwind CSS.

## Features

- **Scene Composer**: Write scene descriptions and optional exclusions with live word/character counts, undo/redo history, dice/brainstorm prompt helpers, style/frame/batch selectors, and advanced settings (seed, prompt guidance, background removal, random mode).
- **Preset Links**: Share render settings via URL query parameters (`style`, `frame`, `batch`) without exposing prompts.
- **Recipe Library**: Browse, search (`Cmd/Ctrl + K`), filter by category or favorites, sort, paginate, preview, append, or copy 24 curated prompt recipes.
- **Studio Drawers**: Built-in **Workbench** scratch pad, **Prompt Tools** modifiers, **Sentinel** local-first privacy overview, and **Saved Images** archive (persisted in `localStorage`).
- **Themes & Shortcuts**: Night/Day theme toggle and keyboard shortcuts (`Cmd/Ctrl + Enter` to generate, `Cmd/Ctrl + K` to search, `Esc` to close drawers).

> **Backend Integration:** Image generation connects to your deployed [`astitva-backend`](https://github.com/tabrezahmed51/astitva-backend) via [`src/astitva.ts`](src/astitva.ts). Set `VITE_API_ORIGIN` (e.g. `https://your-backend.vercel.app`, without `/api`) in Vercel environment variables, or configure it at runtime inside the **Sentinel** drawer. When unset, generation runs in local preview mode. The sample preview references `/studio-sample.jpg`, which is not bundled in `public/`.

## Tech Stack

- [Vite](https://vite.dev/) 7
- [TypeScript](https://www.typescriptlang.org/) 5.9
- [Tailwind CSS](https://tailwindcss.com/) 4
- [React](https://react.dev/) 19 (included in template dependencies; UI is currently mounted directly in `src/main.tsx`)

## Getting Started

```bash
npm install
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
├── index.html          # App entry HTML
├── package.json        # Dependencies and scripts
├── public/             # Static assets (favicon.svg, vite.svg)
├── src/
│   ├── main.tsx        # Astitva UI logic and rendering
│   ├── index.css       # Theme variables, layout, and responsive styles
│   ├── App.tsx         # Unused Vite React template file
│   ├── App.css         # Unused Vite React template styles
│   └── assets/         # Template assets
├── tsconfig*.json      # TypeScript configuration
├── eslint.config.js    # ESLint configuration
├── vercel.json         # Vercel install configuration
└── vite.config.ts      # Vite configuration
```

## License

This project is licensed under the [MIT License](LICENSE).
