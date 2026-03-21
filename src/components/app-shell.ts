import { Chapter, ComponentHandle, Page, Route } from '../types/index.ts';
import { createSidebar } from './sidebar.ts';
import { createContentView } from './content-view.ts';
import { createPlayground } from './playground.ts';
import { navigate } from '../router/index.ts';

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

  function getAllPages(): { chapterId: string; pageId: string }[] {
    const all: { chapterId: string; pageId: string }[] = [];
    for (const ch of chapters) {
      for (const pg of ch.pages) {
        all.push({ chapterId: ch.id, pageId: pg.id });
      }
    }
    return all;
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

    currentPlayground = createPlayground(page.initialCode, chapter.id, page.id);
    main.appendChild(currentPlayground.element);

    // Prev/Next navigation
    const allPages = getAllPages();
    const currentIndex = allPages.findIndex(
      (p) => p.chapterId === chapter.id && p.pageId === page.id,
    );

    const nav = document.createElement('div');
    nav.className = 'page-nav';

    if (currentIndex > 0) {
      const prev = allPages[currentIndex - 1];
      const prevBtn = document.createElement('button');
      prevBtn.className = 'btn';
      const prevChapter = chapters.find((c) => c.id === prev.chapterId);
      const prevPage = prevChapter?.pages.find((p) => p.id === prev.pageId);
      prevBtn.textContent = `\u2190 ${prevPage?.title ?? 'Previous'}`;
      prevBtn.addEventListener('click', () => {
        navigate(prev.chapterId, prev.pageId);
      });
      nav.appendChild(prevBtn);
    } else {
      nav.appendChild(document.createElement('span'));
    }

    if (currentIndex < allPages.length - 1) {
      const next = allPages[currentIndex + 1];
      const nextBtn = document.createElement('button');
      nextBtn.className = 'btn';
      const nextChapter = chapters.find((c) => c.id === next.chapterId);
      const nextPage = nextChapter?.pages.find((p) => p.id === next.pageId);
      nextBtn.textContent = `${nextPage?.title ?? 'Next'} \u2192`;
      nextBtn.addEventListener('click', () => {
        navigate(next.chapterId, next.pageId);
      });
      nav.appendChild(nextBtn);
    }

    main.appendChild(nav);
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
