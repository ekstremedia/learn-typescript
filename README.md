# Learn TypeScript

An interactive TypeScript learning platform with live code playgrounds. Each lesson includes explanatory text and an in-browser editor where you can write, run, and experiment with TypeScript code — no backend required.

## Features

- **Live code editor** — CodeMirror 6 with TypeScript syntax highlighting and dark theme
- **In-browser transpilation** — esbuild-wasm compiles TypeScript to JavaScript instantly
- **Real type checking** — the TypeScript compiler runs in the browser and reports type errors as warnings
- **Sandboxed execution** — code runs in a sandboxed iframe with console output captured via postMessage
- **Resizable split pane** — drag to resize the editor and output panels
- **Progress tracking** — completed lessons are saved in localStorage with checkmarks in the sidebar
- **Keyboard shortcuts** — Ctrl/Cmd+Enter to run code
- **Hash-based routing** — works on GitHub Pages with no server configuration

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to start.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Typecheck + production build |
| `npm run preview` | Preview the production build |
| `npm run test` | Run tests with Vitest |
| `npm run test:watch` | Run tests in watch mode |

## Tech Stack

- **Vite** — build tool and dev server
- **TypeScript** — strict mode, vanilla (no framework)
- **CodeMirror 6** — code editor
- **esbuild-wasm** — in-browser TS → JS transpilation
- **Vitest** — testing framework

## Project Structure

```
src/
├── main.ts                 # App bootstrap
├── types/index.ts          # Core types (Chapter, Page, Route, ComponentHandle)
├── router/index.ts         # Hash-based router (#/chapterId/pageId)
├── sandbox/
│   ├── transpiler.ts       # esbuild-wasm + TypeScript type checker
│   └── executor.ts         # Sandboxed iframe execution
├── components/
│   ├── app-shell.ts        # Top-level layout
│   ├── sidebar.ts          # Chapter/page navigation
│   ├── content-view.ts     # Page content renderer
│   ├── code-editor.ts      # CodeMirror 6 wrapper
│   ├── output-panel.ts     # Console output display
│   ├── split-pane.ts       # Resizable split layout
│   └── playground.ts       # Editor + output + run/reset
├── progress.ts             # localStorage progress tracking
└── chapters/
    ├── index.ts            # Chapter registry
    ├── _demo.ts            # Getting Started
    ├── interfaces.ts       # Interfaces & Type Aliases
    ├── functions.ts        # Functions
    ├── unions.ts           # Union & Intersection Types
    ├── narrowing.ts        # Type Narrowing
    ├── generics.ts         # Generics
    ├── utility-types.ts    # Utility Types
    ├── classes.ts          # Classes
    ├── modules.ts          # Modules
    └── async.ts            # Async/Await
```

## Adding Content

Create a new file in `src/chapters/` and register it in `src/chapters/index.ts`:

```typescript
import { Chapter } from '../types/index.ts';

export const myChapter: Chapter = {
  id: 'my-chapter',
  title: 'My Chapter',
  pages: [
    {
      id: 'first-page',
      title: 'First Page',
      content: '<p>Explanation goes here.</p>',
      initialCode: 'console.log("Hello!");',
    },
  ],
};
```

## License

MIT
