import { initTranspiler } from './sandbox/transpiler.ts';
import { createAppShell } from './components/app-shell.ts';
import { createRouter } from './router/index.ts';
import { chapters } from './chapters/index.ts';

async function main() {
  const app = document.getElementById('app')!;
  app.textContent = 'Loading...';

  await initTranspiler();

  app.textContent = '';
  const shell = createAppShell(chapters);
  app.appendChild(shell.element);

  createRouter((route) => {
    if (route.chapterId && route.pageId) {
      const chapter = chapters.find((c) => c.id === route.chapterId);
      const page = chapter?.pages.find((p) => p.id === route.pageId);
      if (chapter && page) {
        shell.renderPage(chapter, page, route);
        return;
      }
    }
    shell.renderLanding(route);
  });
}

main();
