const STORAGE_KEY = 'learn-ts-progress';

function getProgress(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, boolean>;
  } catch {
    return {};
  }
}

function markCompleted(chapterId: string, pageId: string): void {
  const progress = getProgress();
  progress[`${chapterId}/${pageId}`] = true;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function isCompleted(chapterId: string, pageId: string): boolean {
  const progress = getProgress();
  return !!progress[`${chapterId}/${pageId}`];
}

export { markCompleted, isCompleted, getProgress };
