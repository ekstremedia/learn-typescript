import { describe, it, expect } from 'vitest';
import { createContentView } from '../components/content-view.ts';
import { createOutputPanel } from '../components/output-panel.ts';
import { createSplitPane } from '../components/split-pane.ts';

describe('createContentView', () => {
  it('renders HTML content', () => {
    const view = createContentView('<p>Hello</p>');
    expect(view.element.innerHTML).toBe('<p>Hello</p>');
    expect(view.element.className).toBe('content-view');
    view.destroy();
  });
});

describe('createOutputPanel', () => {
  it('appends console entries', () => {
    const panel = createOutputPanel();
    panel.append({ method: 'log', args: ['hello world'] });
    const lines = panel.element.querySelectorAll('.output-line');
    expect(lines.length).toBe(1);
    expect(lines[0].textContent).toBe('hello world');
    panel.destroy();
  });

  it('applies correct class per method', () => {
    const panel = createOutputPanel();
    panel.append({ method: 'error', args: ['fail'] });
    const line = panel.element.querySelector('.output-line');
    expect(line?.classList.contains('output-error')).toBe(true);
    panel.destroy();
  });

  it('clears output', () => {
    const panel = createOutputPanel();
    panel.append({ method: 'log', args: ['one'] });
    panel.append({ method: 'log', args: ['two'] });
    panel.clear();
    const lines = panel.element.querySelectorAll('.output-line');
    expect(lines.length).toBe(0);
    panel.destroy();
  });
});

describe('createSplitPane', () => {
  it('creates a split layout with left, divider, and right', () => {
    const left = document.createElement('div');
    const right = document.createElement('div');
    const pane = createSplitPane(left, right);

    expect(pane.element.className).toBe('split-pane');
    expect(pane.element.children.length).toBe(3);
    expect(pane.element.querySelector('.split-left')).toBeTruthy();
    expect(pane.element.querySelector('.split-divider')).toBeTruthy();
    expect(pane.element.querySelector('.split-right')).toBeTruthy();
    pane.destroy();
  });
});
