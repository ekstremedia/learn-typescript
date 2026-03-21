# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Dev Commands

- `npm run dev` — start Vite dev server
- `npm run build` — typecheck with `tsc` then build with Vite
- `npm run preview` — preview the production build

## Formatting

Prettier is configured (single quotes, 80 char width, 2-space tabs). Format with `npx prettier --write .`

## Architecture

This is a simple Vite + TypeScript frontend app (no framework). Single entry point at `src/main.ts` which sets up a counter widget that manipulates the DOM directly. The HTML shell is `index.html` with static assets in `public/`.

TypeScript is configured in strict mode with `noUnusedLocals` and `noUnusedParameters` enabled.
