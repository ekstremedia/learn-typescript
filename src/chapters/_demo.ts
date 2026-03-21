import { Chapter } from '../types/index.ts';

export const demoChapter: Chapter = {
  id: 'demo',
  title: 'Getting Started',
  pages: [
    {
      id: 'hello',
      title: 'Hello TypeScript',
      content: `
        <p>TypeScript adds static types to JavaScript. Let's start with a simple example.</p>
        <p>Try changing the variable type or value and click <strong>Run</strong> to see the output.</p>
      `,
      initialCode: `const greeting: string = "Hello, TypeScript!";\nconsole.log(greeting);\n\nconst year: number = 2026;\nconsole.log(\`It's the year \${year}\`);`,
    },
    {
      id: 'types',
      title: 'Basic Types',
      content: `
        <p>TypeScript has a rich set of basic types. Here's every one you'll use regularly:</p>
        <ul>
          <li><code>string</code> — textual data. Supports template literals with backticks.</li>
          <li><code>number</code> — all numeric values: integers, floats, hex, binary, and octal. No separate <code>int</code> or <code>float</code>.</li>
          <li><code>boolean</code> — <code>true</code> or <code>false</code>.</li>
          <li><code>bigint</code> — arbitrarily large integers, created with the <code>n</code> suffix (e.g. <code>100n</code>).</li>
          <li><code>symbol</code> — unique, immutable identifiers created with <code>Symbol()</code>. Useful as object property keys.</li>
          <li><code>null</code> — the intentional absence of a value.</li>
          <li><code>undefined</code> — a variable that has been declared but not assigned.</li>
          <li><code>array</code> — ordered lists, written as <code>type[]</code> or <code>Array&lt;type&gt;</code>.</li>
          <li><code>tuple</code> — fixed-length arrays where each position has a specific type, e.g. <code>[string, number]</code>.</li>
          <li><code>enum</code> — a set of named constants. Can be numeric or string-valued.</li>
          <li><code>any</code> — opts out of type checking entirely. Use sparingly.</li>
          <li><code>unknown</code> — the type-safe counterpart to <code>any</code>. You must narrow it before using it.</li>
          <li><code>void</code> — used for functions that don't return a value.</li>
          <li><code>never</code> — represents values that never occur, like a function that always throws.</li>
          <li><code>object</code> — any non-primitive value (not <code>string</code>, <code>number</code>, <code>boolean</code>, <code>symbol</code>, <code>null</code>, or <code>undefined</code>).</li>
        </ul>
        <p>The playground below demonstrates each type. Try changing values or introducing type mismatches to see the compiler catch errors!</p>
        <p>For the full reference, see the <a href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html" target="_blank" rel="noopener">official TypeScript Handbook</a>.</p>
      `,
      initialCode: `// string
let greeting: string = "Hello, TypeScript!";

// number — integers, floats, hex, all the same type
let age: number = 30;
let pi: number = 3.14;
let hex: number = 0xff;

// boolean
let isDone: boolean = false;

// bigint — for numbers beyond Number.MAX_SAFE_INTEGER
let huge: bigint = 9007199254740991n;

// symbol — every symbol is unique
let id: symbol = Symbol("id");

// null and undefined
let empty: null = null;
let notSet: undefined = undefined;

// array — two equivalent syntaxes
let fruits: string[] = ["apple", "banana", "cherry"];
let scores: Array<number> = [95, 87, 100];

// tuple — fixed types at each position
let pair: [string, number] = ["age", 30];

// enum — named constants
enum Color { Red, Green, Blue }
let favorite: Color = Color.Green;

// any — escapes the type system (avoid if possible)
let flexible: any = "could be anything";
flexible = 42;

// unknown — safe alternative to any (must narrow first)
let mystery: unknown = "surprise";
if (typeof mystery === "string") {
  console.log(mystery.toUpperCase());
}

// void — function that returns nothing
function logMessage(msg: string): void {
  console.log(msg);
}

// never — function that never returns
function fail(msg: string): never {
  throw new Error(msg);
}

// object — any non-primitive
let user: object = { name: "Alice" };

// Print them out
console.log("greeting:", greeting);
console.log("age:", age, "pi:", pi, "hex:", hex);
console.log("isDone:", isDone);
console.log("huge:", huge.toString());
console.log("id:", id.toString());
console.log("empty:", empty, "notSet:", notSet);
console.log("fruits:", fruits.join(", "));
console.log("scores:", scores.join(", "));
console.log("pair:", pair[0], pair[1]);
console.log("favorite color:", Color[favorite]);
console.log("flexible:", flexible);
logMessage("This function returns void");`,
    },
  ],
};
