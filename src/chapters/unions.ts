import { Chapter } from '../types/index.ts';

export const unionsChapter: Chapter = {
  id: 'unions',
  title: 'Union & Intersection Types',
  pages: [
    {
      id: 'union-types',
      title: 'Union Types',
      content: `
        <p>A union type describes a value that can be one of several types. Use the pipe <code>|</code> operator to combine types.</p>
        <ul>
          <li>You can only access members that are common to <strong>all</strong> types in the union — unless you narrow the type first.</li>
          <li>Unions work with primitives, interfaces, and literal types.</li>
        </ul>
        <p>See the <a href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types" target="_blank" rel="noopener">Handbook — Union Types</a>.</p>
      `,
      initialCode: `// Union of primitive types
function formatId(id: string | number): string {
  if (typeof id === "string") {
    return id.toUpperCase();
  }
  return \`#\${id}\`;
}

console.log(formatId("abc"));
console.log(formatId(123));

// Union of literal types (like an enum)
type Status = "pending" | "active" | "archived";

function getStatusLabel(status: Status): string {
  switch (status) {
    case "pending": return "Pending Review";
    case "active": return "Currently Active";
    case "archived": return "Archived";
  }
}

console.log(getStatusLabel("active"));

// Union with arrays
function printAll(values: string | string[]): void {
  if (Array.isArray(values)) {
    console.log("Array:", values.join(", "));
  } else {
    console.log("Single:", values);
  }
}

printAll("hello");
printAll(["a", "b", "c"]);`,
    },
    {
      id: 'intersection-types',
      title: 'Intersection Types',
      content: `
        <p>An intersection type combines multiple types into one using the <code>&amp;</code> operator. The resulting type has <strong>all</strong> properties from every intersected type.</p>
        <p>Intersections are especially useful for composing types together — similar to interface extension but more flexible.</p>
        <p>See the <a href="https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types" target="_blank" rel="noopener">Handbook — Intersection Types</a>.</p>
      `,
      initialCode: `type HasId = {
  id: number;
};

type HasEmail = {
  email: string;
};

type HasRole = {
  role: "admin" | "user";
};

// Intersection: must have ALL properties
type AdminUser = HasId & HasEmail & HasRole;

const admin: AdminUser = {
  id: 1,
  email: "admin@example.com",
  role: "admin",
};

console.log("Admin:", admin.id, admin.email, admin.role);

// Intersection with inline types
type Timestamped<T> = T & {
  createdAt: Date;
  updatedAt: Date;
};

type Article = {
  title: string;
  body: string;
};

const post: Timestamped<Article> = {
  title: "TypeScript Tips",
  body: "Intersections are powerful!",
  createdAt: new Date("2026-01-15"),
  updatedAt: new Date("2026-03-21"),
};

console.log(\`"\${post.title}" updated: \${post.updatedAt.toDateString()}\`);`,
    },
    {
      id: 'discriminated-unions',
      title: 'Discriminated Unions',
      content: `
        <p>A discriminated union is a pattern where each member of a union has a common property (the <strong>discriminant</strong>) with a unique literal type. This lets TypeScript narrow the type automatically in <code>switch</code> or <code>if</code> statements.</p>
        <ul>
          <li>Each variant shares a property with a distinct literal value (e.g., <code>kind: "circle"</code>).</li>
          <li>TypeScript narrows the type based on checking the discriminant.</li>
          <li>Use <code>never</code> in the default case to ensure exhaustive handling.</li>
        </ul>
        <p>See the <a href="https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions" target="_blank" rel="noopener">Handbook — Discriminated Unions</a>.</p>
      `,
      initialCode: `interface Circle {
  kind: "circle";
  radius: number;
}

interface Rectangle {
  kind: "rectangle";
  width: number;
  height: number;
}

interface Triangle {
  kind: "triangle";
  base: number;
  height: number;
}

type Shape = Circle | Rectangle | Triangle;

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      return shape.width * shape.height;
    case "triangle":
      return (shape.base * shape.height) / 2;
  }
}

const shapes: Shape[] = [
  { kind: "circle", radius: 5 },
  { kind: "rectangle", width: 10, height: 3 },
  { kind: "triangle", base: 8, height: 6 },
];

for (const s of shapes) {
  console.log(\`\${s.kind}: area = \${area(s).toFixed(2)}\`);
}`,
    },
  ],
};
