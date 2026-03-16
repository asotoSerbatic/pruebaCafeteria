# Copilot instructions for this repository

This file summarizes how to build, lint, and understand the high-level structure so future Copilot sessions can operate effectively.

## Build, preview, lint, and test commands
- Start dev server (HMR): npm run dev  # runs `vite`
- Build production bundle: npm run build  # runs `tsc -b && vite build`
- Preview production build locally: npm run preview  # runs `vite preview`
- Lint: npm run lint  # runs `eslint .`

Notes:
- There is no test runner or `test` script configured in package.json. No single-test command exists yet.
- TypeScript composite build is used (`tsc -b`) before `vite build`.

## High-level architecture
- Tech stack: React + TypeScript + Vite (React 19). Uses @vitejs/plugin-react-swc and the React Compiler configuration referenced in README.
- Entry points: index.html -> src/main.tsx -> src/App.tsx
- UI: Tailwind CSS + shadcn (shadcn package) + Radix UI + lucide-react for icons. Styling utilities include tailwind-merge and class-variance-authority (cva).
- Components are organized under `src/components/` and styles under `src/styles` / `src/index.css`.
- Static assets live in `public/` and `src/assets/`.
- No server/backend code in this repository; it's a client-only SPA that builds with Vite.

## Key conventions and patterns
- Component patterns: Expect functional React components written in TypeScript (TSX). Project dependencies indicate use of shadcn/radix and cva for component variants.
- Styling: Tailwind utilities are the primary styling method. When variant styling is needed, `class-variance-authority` patterns (cva) are used.
- Build and type checking: `tsc -b` is part of the production build; any added code that requires new project references should update tsconfig.* files.
- Linting: ESLint is configured via `eslint.config.js`. Some rules may be type-aware if `tsconfig.app.json` / `tsconfig.node.json` are enabled in parserOptions.

## Files of interest for Copilot prompts
- src/main.tsx — application bootstrap
- src/App.tsx — top-level app component
- src/components/ — UI components and shared building blocks
- eslint.config.js, tsconfig.app.json, tsconfig.node.json — important for linting/type-checking context

## AI/assistant config discovery
- No AI assistant-specific configuration files were found (CLAUDE.md, .cursorrules, AGENTS.md, .windsurfrules, CONVENTIONS.md, etc.).

## When updating this file
- Keep the `Build` and `Scripts` section in sync with package.json.
- Add test runner instructions here if/when tests are added.

