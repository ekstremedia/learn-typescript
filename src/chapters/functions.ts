import { Chapter } from '../types/index.ts';

export const functionsChapter: Chapter = {
  id: 'functions',
  title: 'Functions',
  pages: [
    {
      id: 'typed-functions',
      title: 'Typed Parameters & Return Types',
      content: `
        <p>TypeScript lets you annotate function parameters and return types. The compiler will enforce that callers pass the right types and that the function returns what it promises.</p>
        <ul>
          <li>Parameter types go after the parameter name: <code>param: type</code></li>
          <li>Return types go after the parameter list: <code>(): returnType</code></li>
          <li>TypeScript can often <strong>infer</strong> return types, but explicit annotations improve readability.</li>
        </ul>
        <p>See the <a href="https://www.typescriptlang.org/docs/handbook/2/functions.html" target="_blank" rel="noopener">Handbook — Functions</a>.</p>
      `,
      initialCode: `// Explicit parameter and return types
function add(a: number, b: number): number {
  return a + b;
}

console.log("add(2, 3):", add(2, 3));

// Arrow function with types
const multiply = (a: number, b: number): number => a * b;
console.log("multiply(4, 5):", multiply(4, 5));

// Function that returns void
function greet(person: string): void {
  console.log(\`Hello, \${person}!\`);
}
greet("Alice");

// Function type as a variable
type MathOp = (x: number, y: number) => number;

const subtract: MathOp = (x, y) => x - y;
console.log("subtract(10, 4):", subtract(10, 4));

// Functions that return promises
async function fetchCount(): Promise<number> {
  return 42;
}
fetchCount().then((n) => console.log("fetchCount:", n));`,
    },
    {
      id: 'optional-default',
      title: 'Optional & Default Parameters',
      content: `
        <p>Parameters can be optional (with <code>?</code>) or have default values. Optional parameters must come after required ones.</p>
        <ul>
          <li><code>param?: type</code> — the argument can be omitted (value will be <code>undefined</code>)</li>
          <li><code>param: type = defaultValue</code> — uses the default when the argument is omitted or <code>undefined</code></li>
        </ul>
      `,
      initialCode: `// Optional parameter
function buildGreeting(title: string, suffix?: string): string {
  if (suffix) {
    return \`\${title}, \${suffix}\`;
  }
  return title;
}

console.log(buildGreeting("Hello"));
console.log(buildGreeting("Hello", "world!"));

// Default parameter
function createUser(
  username: string,
  role: string = "viewer",
  active: boolean = true,
): string {
  return \`\${username} (role: \${role}, active: \${active})\`;
}

console.log(createUser("alice"));
console.log(createUser("bob", "admin"));
console.log(createUser("charlie", "editor", false));`,
    },
    {
      id: 'overloads',
      title: 'Function Overloads',
      content: `
        <p>Function overloads let you describe a function that can be called in different ways. You write multiple <strong>overload signatures</strong> followed by one <strong>implementation signature</strong>.</p>
        <p>The implementation signature must be compatible with all overload signatures, but callers only see the overload signatures.</p>
        <p>See the <a href="https://www.typescriptlang.org/docs/handbook/2/functions.html#function-overloads" target="_blank" rel="noopener">Handbook — Function Overloads</a>.</p>
      `,
      initialCode: `// Overload signatures
function format(value: string): string;
function format(value: number): string;
function format(value: boolean): string;
// Implementation signature
function format(value: string | number | boolean): string {
  if (typeof value === "string") {
    return \`"\${value}"\`;
  } else if (typeof value === "number") {
    return value.toFixed(2);
  } else {
    return value ? "YES" : "NO";
  }
}

console.log(format("hello"));
console.log(format(3.14159));
console.log(format(true));

// Another example: different return types per overload
function createElement(tag: "a"): HTMLAnchorElement;
function createElement(tag: "div"): HTMLDivElement;
function createElement(tag: string): HTMLElement;
function createElement(tag: string): HTMLElement {
  return document.createElement(tag);
}

const link = createElement("a");
console.log("Created element:", link.tagName);`,
    },
    {
      id: 'rest-params',
      title: 'Rest Parameters',
      content: `
        <p>Rest parameters let a function accept any number of arguments, collected into an array. Use the <code>...</code> syntax with a type annotation.</p>
        <ul>
          <li>Rest parameters must be the last parameter in the list.</li>
          <li>The type is always an array: <code>...args: type[]</code></li>
        </ul>
      `,
      initialCode: `// Basic rest parameter
function sum(...numbers: number[]): number {
  return numbers.reduce((total, n) => total + n, 0);
}

console.log("sum(1,2,3):", sum(1, 2, 3));
console.log("sum(10,20):", sum(10, 20));

// Rest parameter with other params
function tag(label: string, ...values: number[]): string {
  return \`\${label}: [\${values.join(", ")}]\`;
}

console.log(tag("scores", 95, 87, 100, 78));

// Rest parameters with tuples
function logEntry(...args: [string, number, boolean]): void {
  const [message, code, ok] = args;
  console.log(\`[\${code}] \${message} (ok: \${ok})\`);
}

logEntry("Request completed", 200, true);

// Spread arguments into a function
const nums: [number, number, number] = [10, 20, 30];
console.log("sum with spread:", sum(...nums));`,
    },
  ],
};
