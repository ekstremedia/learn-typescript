import { ComponentHandle } from '../types/index.ts';
import { createCodeEditor } from './code-editor.ts';
import { createOutputPanel } from './output-panel.ts';
import { createSplitPane } from './split-pane.ts';
import { createExecutor } from '../sandbox/executor.ts';
import { transpile, typeCheck } from '../sandbox/transpiler.ts';
import { markCompleted } from '../progress.ts';

export function createPlayground(
  initialCode: string,
  chapterId?: string,
  pageId?: string,
): ComponentHandle {
  const container = document.createElement('div');
  container.className = 'playground';

  const toolbar = document.createElement('div');
  toolbar.className = 'playground-toolbar';

  const runBtn = document.createElement('button');
  runBtn.textContent = 'Run';
  runBtn.className = 'btn btn-run';
  runBtn.title = 'Run code (Ctrl+Enter)';

  const resetBtn = document.createElement('button');
  resetBtn.textContent = 'Reset';
  resetBtn.className = 'btn';

  toolbar.append(runBtn, resetBtn);

  const editor = createCodeEditor(initialCode);
  const outputPanel = createOutputPanel();
  const splitPane = createSplitPane(editor.element, outputPanel.element);

  const iframeContainer = document.createElement('div');
  iframeContainer.style.display = 'none';
  container.appendChild(iframeContainer);

  const executor = createExecutor(
    iframeContainer,
    (entry) => outputPanel.append(entry),
    () => {
      runBtn.disabled = false;
      runBtn.textContent = 'Run';
      if (chapterId && pageId) {
        markCompleted(chapterId, pageId);
      }
    },
  );

  async function run() {
    runBtn.disabled = true;
    runBtn.textContent = 'Running...';
    outputPanel.clear();

    try {
      const code = editor.getCode();
      const diagnostics = typeCheck(code);
      for (const d of diagnostics) {
        const prefix = d.line !== undefined ? `Line ${d.line}: ` : '';
        outputPanel.append({
          method: 'warn',
          args: [`⚠ ${prefix}${d.message}`],
        });
      }
      const js = await transpile(code);
      executor.run(js);
    } catch (err) {
      outputPanel.append({
        method: 'error',
        args: [err instanceof Error ? err.message : String(err)],
      });
      runBtn.disabled = false;
      runBtn.textContent = 'Run';
    }
  }

  function reset() {
    editor.setCode(initialCode);
    outputPanel.clear();
  }

  function handleKeydown(e: KeyboardEvent) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      run();
    }
  }

  runBtn.addEventListener('click', run);
  resetBtn.addEventListener('click', reset);
  container.addEventListener('keydown', handleKeydown);

  container.append(toolbar, splitPane.element);

  return {
    element: container,
    destroy() {
      runBtn.removeEventListener('click', run);
      resetBtn.removeEventListener('click', reset);
      container.removeEventListener('keydown', handleKeydown);
      executor.destroy();
      editor.destroy();
      outputPanel.destroy();
      splitPane.destroy();
      container.remove();
    },
  };
}
