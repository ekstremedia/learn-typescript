import { ComponentHandle } from '../types/index.ts';
import { EditorView, basicSetup } from 'codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';

export interface CodeEditorHandle extends ComponentHandle {
  getCode: () => string;
  setCode: (code: string) => void;
}

export function createCodeEditor(initialCode: string): CodeEditorHandle {
  const container = document.createElement('div');
  container.className = 'code-editor';

  const view = new EditorView({
    doc: initialCode,
    extensions: [
      basicSetup,
      javascript({ typescript: true }),
      oneDark,
      EditorView.theme({
        '&': { height: '100%' },
        '.cm-scroller': { overflow: 'auto' },
      }),
    ],
    parent: container,
  });

  return {
    element: container,
    getCode: () => view.state.doc.toString(),
    setCode: (code: string) => {
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: code },
      });
    },
    destroy() {
      view.destroy();
      container.remove();
    },
  };
}
