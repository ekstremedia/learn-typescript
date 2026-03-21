import { describe, it, expect } from 'vitest';
import { chapters } from '../chapters/index.ts';

describe('chapters', () => {
  it('has at least one chapter', () => {
    expect(chapters.length).toBeGreaterThan(0);
  });

  it('every chapter has an id, title, and pages', () => {
    for (const chapter of chapters) {
      expect(chapter.id).toBeTruthy();
      expect(chapter.title).toBeTruthy();
      expect(chapter.pages.length).toBeGreaterThan(0);
    }
  });

  it('every page has required fields', () => {
    for (const chapter of chapters) {
      for (const page of chapter.pages) {
        expect(page.id).toBeTruthy();
        expect(page.title).toBeTruthy();
        expect(page.content).toBeTruthy();
        expect(page.initialCode).toBeTruthy();
      }
    }
  });

  it('has unique chapter ids', () => {
    const ids = chapters.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has unique page ids within each chapter', () => {
    for (const chapter of chapters) {
      const ids = chapter.pages.map((p) => p.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
});
