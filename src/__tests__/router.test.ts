import { describe, it, expect } from 'vitest';
import { parseHash } from '../router/index.ts';

describe('parseHash', () => {
  it('returns nulls for empty hash', () => {
    expect(parseHash('')).toEqual({ chapterId: null, pageId: null });
  });

  it('returns nulls for bare hash', () => {
    expect(parseHash('#')).toEqual({ chapterId: null, pageId: null });
    expect(parseHash('#/')).toEqual({ chapterId: null, pageId: null });
  });

  it('parses chapter and page', () => {
    expect(parseHash('#/demo/hello')).toEqual({
      chapterId: 'demo',
      pageId: 'hello',
    });
  });

  it('parses chapter only', () => {
    expect(parseHash('#/demo')).toEqual({
      chapterId: 'demo',
      pageId: null,
    });
  });
});
