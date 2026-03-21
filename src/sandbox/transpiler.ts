import { initialize, transform } from 'esbuild-wasm/esm/browser.js';
import ts from 'typescript';

let initialized = false;

const libFiles: Record<string, string> = {};

async function loadLibFile(name: string): Promise<void> {
  const url = `https://unpkg.com/typescript@${ts.version}/lib/${name}`;
  const res = await fetch(url);
  if (res.ok) {
    libFiles[name] = await res.text();
  }
}

export async function initTranspiler(): Promise<void> {
  if (initialized) return;
  await Promise.all([
    initialize({
      wasmURL: 'https://unpkg.com/esbuild-wasm@0.27.4/esbuild.wasm',
    }),
    loadLibFile('lib.es2020.d.ts'),
    loadLibFile('lib.es2019.d.ts'),
    loadLibFile('lib.es2018.d.ts'),
    loadLibFile('lib.es2017.d.ts'),
    loadLibFile('lib.es2016.d.ts'),
    loadLibFile('lib.es2015.d.ts'),
    loadLibFile('lib.es5.d.ts'),
    loadLibFile('lib.es2015.core.d.ts'),
    loadLibFile('lib.es2015.collection.d.ts'),
    loadLibFile('lib.es2015.generator.d.ts'),
    loadLibFile('lib.es2015.iterable.d.ts'),
    loadLibFile('lib.es2015.promise.d.ts'),
    loadLibFile('lib.es2015.proxy.d.ts'),
    loadLibFile('lib.es2015.reflect.d.ts'),
    loadLibFile('lib.es2015.symbol.d.ts'),
    loadLibFile('lib.es2015.symbol.wellknown.d.ts'),
    loadLibFile('lib.es2016.array.include.d.ts'),
    loadLibFile('lib.es2016.intl.d.ts'),
    loadLibFile('lib.es2017.date.d.ts'),
    loadLibFile('lib.es2017.intl.d.ts'),
    loadLibFile('lib.es2017.object.d.ts'),
    loadLibFile('lib.es2017.sharedmemory.d.ts'),
    loadLibFile('lib.es2017.string.d.ts'),
    loadLibFile('lib.es2017.typedarrays.d.ts'),
    loadLibFile('lib.es2018.asyncgenerator.d.ts'),
    loadLibFile('lib.es2018.asynciterable.d.ts'),
    loadLibFile('lib.es2018.intl.d.ts'),
    loadLibFile('lib.es2018.promise.d.ts'),
    loadLibFile('lib.es2018.regexp.d.ts'),
    loadLibFile('lib.es2019.array.d.ts'),
    loadLibFile('lib.es2019.intl.d.ts'),
    loadLibFile('lib.es2019.object.d.ts'),
    loadLibFile('lib.es2019.string.d.ts'),
    loadLibFile('lib.es2019.symbol.d.ts'),
    loadLibFile('lib.es2020.bigint.d.ts'),
    loadLibFile('lib.es2020.date.d.ts'),
    loadLibFile('lib.es2020.intl.d.ts'),
    loadLibFile('lib.es2020.number.d.ts'),
    loadLibFile('lib.es2020.promise.d.ts'),
    loadLibFile('lib.es2020.sharedmemory.d.ts'),
    loadLibFile('lib.es2020.string.d.ts'),
    loadLibFile('lib.es2020.symbol.wellknown.d.ts'),
    loadLibFile('lib.dom.d.ts'),
    loadLibFile('lib.dom.iterable.d.ts'),
    loadLibFile('lib.decorators.d.ts'),
    loadLibFile('lib.decorators.legacy.d.ts'),
  ]);
  initialized = true;
}

export interface Diagnostic {
  message: string;
  line: number | undefined;
}

export function typeCheck(code: string): Diagnostic[] {
  const inputName = 'input.ts';

  const sourceFiles: Record<string, ts.SourceFile> = {};

  sourceFiles[inputName] = ts.createSourceFile(
    inputName,
    code + '\nexport {};\n',
    ts.ScriptTarget.ES2020,
    true,
  );

  for (const [name, content] of Object.entries(libFiles)) {
    sourceFiles[name] = ts.createSourceFile(
      name,
      content,
      ts.ScriptTarget.ES2020,
      true,
    );
  }

  const host: ts.CompilerHost = {
    getSourceFile: (name) => sourceFiles[name],
    getDefaultLibFileName: () => 'lib.es2020.d.ts',
    writeFile: () => {},
    getCurrentDirectory: () => '/',
    getCanonicalFileName: (f) => f,
    useCaseSensitiveFileNames: () => true,
    getNewLine: () => '\n',
    fileExists: (name) => name in sourceFiles,
    readFile: (name) => libFiles[name],
  };

  const program = ts.createProgram(
    [inputName, ...Object.keys(libFiles)],
    {
      strict: true,
      noEmit: true,
      target: ts.ScriptTarget.ES2020,
      lib: Object.keys(libFiles),
    },
    host,
  );

  const diagnostics = [
    ...program.getSyntacticDiagnostics(sourceFiles[inputName]),
    ...program.getSemanticDiagnostics(sourceFiles[inputName]),
  ];

  return diagnostics.map((d) => {
    const line =
      d.file && d.start !== undefined
        ? d.file.getLineAndCharacterOfPosition(d.start).line + 1
        : undefined;
    return {
      message: ts.flattenDiagnosticMessageText(d.messageText, '\n'),
      line,
    };
  });
}

export async function transpile(tsCode: string): Promise<string> {
  const result = await transform(tsCode, {
    loader: 'ts',
    target: 'es2020',
  });
  return result.code;
}
