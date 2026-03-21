import { ComponentHandle } from '../types/index.ts';

export function createSplitPane(
  left: HTMLElement,
  right: HTMLElement,
): ComponentHandle {
  const container = document.createElement('div');
  container.className = 'split-pane';
  container.style.setProperty('--left-width', '50%');

  const leftPanel = document.createElement('div');
  leftPanel.className = 'split-left';
  leftPanel.appendChild(left);

  const divider = document.createElement('div');
  divider.className = 'split-divider';

  const rightPanel = document.createElement('div');
  rightPanel.className = 'split-right';
  rightPanel.appendChild(right);

  container.append(leftPanel, divider, rightPanel);

  let dragging = false;

  function onMouseDown(e: MouseEvent) {
    e.preventDefault();
    dragging = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  }

  function onMouseMove(e: MouseEvent) {
    if (!dragging) return;
    const rect = container.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(Math.max(pct, 20), 80);
    container.style.setProperty('--left-width', `${clamped}%`);
  }

  function onMouseUp() {
    if (!dragging) return;
    dragging = false;
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  }

  divider.addEventListener('mousedown', onMouseDown);
  document.addEventListener('mousemove', onMouseMove);
  document.addEventListener('mouseup', onMouseUp);

  return {
    element: container,
    destroy() {
      divider.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
      container.remove();
    },
  };
}
