export interface Page {
  id: string;
  title: string;
  content: string;
  initialCode: string;
}

export interface Chapter {
  id: string;
  title: string;
  pages: Page[];
}

export interface Route {
  chapterId: string | null;
  pageId: string | null;
}

export interface ComponentHandle {
  element: HTMLElement;
  destroy: () => void;
}
