import { Chapter, ComponentHandle, Route } from '../types/index.ts';
import { navigate } from '../router/index.ts';
import { isCompleted } from '../progress.ts';

export interface SidebarHandle extends ComponentHandle {
  update: (chapters: Chapter[], route: Route) => void;
}

export function createSidebar(chapters: Chapter[]): SidebarHandle {
  const nav = document.createElement('nav');
  nav.className = 'sidebar';

  const header = document.createElement('div');
  header.className = 'sidebar-header';

  const title = document.createElement('a');
  title.href = '#/';
  title.className = 'sidebar-title';
  title.textContent = 'Learn TypeScript';

  const toggleBtn = document.createElement('button');
  toggleBtn.className = 'sidebar-toggle';
  toggleBtn.textContent = '\u2630';
  toggleBtn.addEventListener('click', () => {
    nav.classList.toggle('sidebar-open');
  });

  header.append(toggleBtn, title);
  nav.appendChild(header);

  const list = document.createElement('div');
  list.className = 'sidebar-list';
  nav.appendChild(list);

  function update(chaps: Chapter[], route: Route) {
    list.innerHTML = '';

    for (const chapter of chaps) {
      const chapterEl = document.createElement('div');
      chapterEl.className = 'sidebar-chapter';

      const chapterTitle = document.createElement('div');
      chapterTitle.className = 'sidebar-chapter-title';
      chapterTitle.textContent = chapter.title;
      chapterEl.appendChild(chapterTitle);

      for (const page of chapter.pages) {
        const pageLink = document.createElement('a');
        pageLink.className = 'sidebar-page';
        if (isCompleted(chapter.id, page.id)) {
          const check = document.createElement('span');
          check.className = 'completed';
          check.textContent = '\u2713 ';
          pageLink.appendChild(check);
        }
        pageLink.appendChild(document.createTextNode(page.title));
        pageLink.href = `#/${chapter.id}/${page.id}`;

        if (route.chapterId === chapter.id && route.pageId === page.id) {
          pageLink.classList.add('active');
        }

        pageLink.addEventListener('click', (e) => {
          e.preventDefault();
          navigate(chapter.id, page.id);
          nav.classList.remove('sidebar-open');
        });

        chapterEl.appendChild(pageLink);
      }

      list.appendChild(chapterEl);
    }
  }

  update(chapters, { chapterId: null, pageId: null });

  return {
    element: nav,
    update,
    destroy() {
      nav.remove();
    },
  };
}
