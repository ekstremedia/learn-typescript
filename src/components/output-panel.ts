import { ComponentHandle } from '../types/index.ts';
import { ConsoleEntry } from '../sandbox/executor.ts';

export interface OutputPanelHandle extends ComponentHandle {
  append: (entry: ConsoleEntry) => void;
  clear: () => void;
}

export function createOutputPanel(): OutputPanelHandle {
  const container = document.createElement('div');
  container.className = 'output-panel';

  const toolbar = document.createElement('div');
  toolbar.className = 'output-toolbar';

  const title = document.createElement('span');
  title.textContent = 'Output';

  const clearBtn = document.createElement('button');
  clearBtn.textContent = 'Clear';
  clearBtn.className = 'btn btn-small';

  toolbar.append(title, clearBtn);

  const output = document.createElement('div');
  output.className = 'output-content';

  container.append(toolbar, output);

  function clear() {
    output.innerHTML = '';
  }

  clearBtn.addEventListener('click', clear);

  function append(entry: ConsoleEntry) {
    const line = document.createElement('div');
    line.className = `output-line output-${entry.method}`;
    line.textContent = entry.args.join(' ');
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }

  return {
    element: container,
    append,
    clear,
    destroy() {
      clearBtn.removeEventListener('click', clear);
      container.remove();
    },
  };
}
