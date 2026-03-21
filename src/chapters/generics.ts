import { Chapter } from '../types/index.ts';

export const genericsChapter: Chapter = {
  id: 'generics',
  title: 'Generics',
  pages: [
    {
      id: 'generic-functions',
      title: 'Generic Functions',
      content: `
        <p>Generics let you write functions that work with <strong>any type</strong> while still preserving type information. Instead of using <code>any</code>, you use a type parameter (conventionally <code>T</code>) that gets filled in by the caller.</p>
        <ul>
          <li>Declare type parameters in angle brackets: <code>&lt;T&gt;</code></li>
          <li>TypeScript can often <strong>infer</strong> the type parameter from the arguments.</li>
          <li>You can also provide it explicitly: <code>fn&lt;string&gt;(arg)</code></li>
        </ul>
        <p>See the <a href="https://www.typescriptlang.org/docs/handbook/2/generics.html" target="_blank" rel="noopener">Handbook — Generics</a>.</p>
      `,
      initialCode: `// A generic identity function
function identity<T>(value: T): T {
  return value;
}

// TypeScript infers T from the argument
const str = identity("hello");
const num = identity(42);
console.log("identity string:", str);
console.log("identity number:", num);

// Generic function to get the first element
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

console.log("first number:", first([10, 20, 30]));
console.log("first string:", first(["a", "b", "c"]));

// Generic function to create pairs
function makePair<T>(a: T, b: T): [T, T] {
  return [a, b];
}

const numPair = makePair(1, 2);
const strPair = makePair("hello", "world");
console.log("number pair:", numPair);
console.log("string pair:", strPair);

// Generic arrow function
const toArray = <T>(value: T): T[] => [value];
console.log("toArray:", toArray(42));`,
    },
    {
      id: 'generic-interfaces',
      title: 'Generic Interfaces & Types',
      content: `
        <p>Interfaces and type aliases can also be generic, allowing you to create reusable type templates.</p>
        <ul>
          <li><code>interface Box&lt;T&gt; { value: T }</code></li>
          <li><code>type Result&lt;T&gt; = { ok: true; data: T } | { ok: false; error: string }</code></li>
        </ul>
      `,
      initialCode: `// Generic interface
interface Box<T> {
  value: T;
  label: string;
}

const stringBox: Box<string> = {
  value: "TypeScript",
  label: "Language",
};

const numberBox: Box<number> = {
  value: 2026,
  label: "Year",
};

console.log(\`\${stringBox.label}: \${stringBox.value}\`);
console.log(\`\${numberBox.label}: \${numberBox.value}\`);

// Generic Result type (like Rust's Result)
type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

function parseAge(input: string): Result<number> {
  const parsed = parseInt(input, 10);
  if (isNaN(parsed)) {
    return { ok: false, error: \`"\${input}" is not a number\` };
  }
  return { ok: true, data: parsed };
}

const r1 = parseAge("25");
const r2 = parseAge("abc");

if (r1.ok) console.log("Parsed age:", r1.data);
if (!r2.ok) console.log("Parse error:", r2.error);

// Generic type alias for a lookup map
type Lookup<T> = { [key: string]: T };
const scores: Lookup<number> = { alice: 95, bob: 87 };
console.log("Alice's score:", scores["alice"]);`,
    },
    {
      id: 'constraints',
      title: 'Constraints with extends',
      content: `
        <p>Sometimes you need to restrict what types can be used as a type parameter. Use <code>extends</code> to add a <strong>constraint</strong>.</p>
        <ul>
          <li><code>&lt;T extends SomeType&gt;</code> — T must be assignable to SomeType</li>
          <li>This lets you safely access properties of the constrained type.</li>
          <li>Common constraint: <code>&lt;T extends object&gt;</code>, <code>&lt;T extends { length: number }&gt;</code></li>
        </ul>
        <p>See the <a href="https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints" target="_blank" rel="noopener">Handbook — Generic Constraints</a>.</p>
      `,
      initialCode: `// Constraint: T must have a length property
interface HasLength {
  length: number;
}

function logLength<T extends HasLength>(item: T): void {
  console.log(\`Value has length: \${item.length}\`);
}

logLength("hello");        // string has .length
logLength([1, 2, 3]);      // array has .length
logLength({ length: 10 }); // object with length

// Constraint with keyof
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const person = { firstName: "Alice", age: 30, city: "Berlin" };
console.log("firstName:", getProperty(person, "firstName"));
console.log("age:", getProperty(person, "age"));

// Constraint with interface
interface Printable {
  toString(): string;
}

function printItems<T extends Printable>(items: T[]): void {
  items.forEach((item) => console.log(item.toString()));
}

printItems([1, 2, 3]);
printItems(["a", "b", "c"]);`,
    },
    {
      id: 'multiple-type-params',
      title: 'Multiple Type Parameters',
      content: `
        <p>Functions and types can have multiple type parameters, each representing a different type. This is useful when you need to track the relationship between several types.</p>
      `,
      initialCode: `// Two type parameters
function mapPair<T, U>(pair: [T, T], fn: (item: T) => U): [U, U] {
  return [fn(pair[0]), fn(pair[1])];
}

const lengths = mapPair(["hello", "hi"], (s) => s.length);
console.log("lengths:", lengths);

const doubled = mapPair([3, 7], (n) => n * 2);
console.log("doubled:", doubled);

// Generic merge function
function merge<A extends object, B extends object>(
  a: A,
  b: B,
): A & B {
  return { ...a, ...b };
}

const merged = merge(
  { city: "Oslo" },
  { country: "Norway", population: 700000 },
);
console.log("merged:", merged);

// Key-value store with two type params
class TypedMap<K, V> {
  private entries: [K, V][] = [];

  set(key: K, value: V): void {
    this.entries.push([key, value]);
  }

  get(key: K): V | undefined {
    const entry = this.entries.find(([k]) => k === key);
    return entry ? entry[1] : undefined;
  }

  show(): void {
    this.entries.forEach(([k, v]) =>
      console.log(\`  \${k} => \${v}\`),
    );
  }
}

const ages = new TypedMap<string, number>();
ages.set("Alice", 30);
ages.set("Bob", 25);
console.log("\\nTypedMap contents:");
ages.show();
console.log("Alice's age:", ages.get("Alice"));`,
    },
  ],
};
