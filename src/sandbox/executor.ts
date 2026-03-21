export interface ConsoleEntry {
  method: string;
  args: string[];
}

export type ConsoleCallback = (entry: ConsoleEntry) => void;
export type DoneCallback = () => void;

export function createExecutor(
  container: HTMLElement,
  onConsole: ConsoleCallback,
  onDone: DoneCallback,
): { run: (jsCode: string) => void; destroy: () => void } {
  let iframe: HTMLIFrameElement | null = null;

  function handler(e: MessageEvent) {
    if (e.source !== iframe?.contentWindow) return;
    if (e.data?.type === 'console') {
      onConsole({ method: e.data.method, args: e.data.args });
    } else if (e.data?.type === 'done') {
      onDone();
    }
  }

  window.addEventListener('message', handler);

  function run(jsCode: string) {
    if (iframe) {
      iframe.remove();
    }
    iframe = document.createElement('iframe');
    iframe.src = './sandbox.html';
    iframe.sandbox.add('allow-scripts');
    iframe.style.display = 'none';
    container.appendChild(iframe);

    iframe.onload = () => {
      iframe?.contentWindow?.postMessage(
        { type: 'execute', code: jsCode },
        '*',
      );
    };
  }

  function destroy() {
    window.removeEventListener('message', handler);
    iframe?.remove();
    iframe = null;
  }

  return { run, destroy };
}
