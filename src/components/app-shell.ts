import { Chapter, ComponentHandle, Page, Route } from '../types/index.ts';
import { createSidebar } from './sidebar.ts';
import { createContentView } from './content-view.ts';
import { createPlayground } from './playground.ts';

export interface AppShellHandle extends ComponentHandle {
  renderPage: (chapter: Chapter, page: Page, route: Route) => void;
  renderLanding: (route: Route) => void;
  updateRoute: (route: Route) => void;
}

export function createAppShell(chapters: Chapter[]): AppShellHandle {
  const container = document.createElement('div');
  container.className = 'app-shell';

  const sidebar = createSidebar(chapters);
  const main = document.createElement('main');
  main.className = 'main-content';

  container.append(sidebar.element, main);

  let currentContent: ComponentHandle | null = null;
  let currentPlayground: ComponentHandle | null = null;

  function clearMain() {
    currentContent?.destroy();
    currentPlayground?.destroy();
    currentContent = null;
    currentPlayground = null;
    main.innerHTML = '';
  }

  function renderPage(chapter: Chapter, page: Page, route: Route) {
    clearMain();
    sidebar.update(chapters, route);

    const pageHeader = document.createElement('h1');
    pageHeader.className = 'page-title';
    pageHeader.textContent = `${chapter.title}: ${page.title}`;
    main.appendChild(pageHeader);

    currentContent = createContentView(page.content);
    main.appendChild(currentContent.element);

    currentPlayground = createPlayground(page.initialCode);
    main.appendChild(currentPlayground.element);
  }

  function renderLanding(route: Route) {
    clearMain();
    sidebar.update(chapters, route);

    const landing = document.createElement('div');
    landing.className = 'landing';
    landing.innerHTML = `
      <h1>Learn TypeScript</h1>
      <p>An interactive guide to TypeScript. Pick a chapter from the sidebar to get started.</p>
    `;
    main.appendChild(landing);
  }

  function updateRoute(route: Route) {
    sidebar.update(chapters, route);
  }

  return {
    element: container,
    renderPage,
    renderLanding,
    updateRoute,
    destroy() {
      clearMain();
      sidebar.destroy();
      container.remove();
    },
  };
}
