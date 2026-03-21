import { Chapter } from '../types/index.ts';

export const utilityTypesChapter: Chapter = {
  id: 'utility-types',
  title: 'Utility Types',
  pages: [
    {
      id: 'partial-required-readonly',
      title: 'Partial, Required & Readonly',
      content: `
        <p>TypeScript provides built-in utility types that transform existing types. These three modify property modifiers:</p>
        <ul>
          <li><code>Partial&lt;T&gt;</code> — makes all properties optional</li>
          <li><code>Required&lt;T&gt;</code> — makes all properties required</li>
          <li><code>Readonly&lt;T&gt;</code> — makes all properties readonly</li>
        </ul>
        <p>See the <a href="https://www.typescriptlang.org/docs/handbook/utility-types.html" target="_blank" rel="noopener">Handbook — Utility Types</a>.</p>
      `,
      initialCode: `interface Config {
  host: string;
  port: number;
  debug?: boolean;
}

// Partial: all properties become optional
// Great for update/patch operations
function updateConfig(
  current: Config,
  updates: Partial<Config>,
): Config {
  return { ...current, ...updates };
}

const config: Config = { host: "localhost", port: 3000 };
const updated = updateConfig(config, { port: 8080, debug: true });
console.log("Updated config:", updated);

// Required: all properties become required
// Even debug is now required
const fullConfig: Required<Config> = {
  host: "production.example.com",
  port: 443,
  debug: false,
};
console.log("Full config:", fullConfig);

// Readonly: prevents reassignment
const frozen: Readonly<Config> = {
  host: "localhost",
  port: 3000,
  debug: true,
};
// frozen.port = 8080; // Error! Cannot assign to 'port'
console.log("Frozen config:", frozen);
console.log("Readonly prevents mutations at compile time");`,
    },
    {
      id: 'pick-omit',
      title: 'Pick & Omit',
      content: `
        <p>These utility types create new types by selecting or excluding properties:</p>
        <ul>
          <li><code>Pick&lt;T, Keys&gt;</code> — creates a type with only the specified keys</li>
          <li><code>Omit&lt;T, Keys&gt;</code> — creates a type with all keys except the specified ones</li>
        </ul>
      `,
      initialCode: `interface Article {
  id: number;
  title: string;
  body: string;
  author: string;
  publishedAt: Date;
  tags: string[];
}

// Pick: select only certain properties
type ArticlePreview = Pick<Article, "id" | "title" | "author">;

const preview: ArticlePreview = {
  id: 1,
  title: "Understanding Utility Types",
  author: "Alice",
};
console.log("Preview:", preview);

// Omit: exclude certain properties
type CreateArticle = Omit<Article, "id" | "publishedAt">;

const draft: CreateArticle = {
  title: "New Article",
  body: "Content goes here...",
  author: "Bob",
  tags: ["typescript", "tutorial"],
};
console.log("Draft:", draft.title, "by", draft.author);
console.log("Tags:", draft.tags.join(", "));

// Combining utilities
type EditableArticle = Partial<Omit<Article, "id">>;

const edits: EditableArticle = {
  title: "Updated Title",
  // Only need to include what changed
};
console.log("Edits:", edits);`,
    },
    {
      id: 'record-exclude-extract',
      title: 'Record, Exclude & Extract',
      content: `
        <p>More utility types for constructing and filtering types:</p>
        <ul>
          <li><code>Record&lt;Keys, Type&gt;</code> — creates an object type with specified keys, all having the same value type</li>
          <li><code>Exclude&lt;Union, Excluded&gt;</code> — removes types from a union</li>
          <li><code>Extract&lt;Union, Extracted&gt;</code> — keeps only matching types from a union</li>
        </ul>
      `,
      initialCode: `// Record: map keys to a value type
type Role = "admin" | "editor" | "viewer";

interface Permissions {
  read: boolean;
  write: boolean;
  delete: boolean;
}

const rolePermissions: Record<Role, Permissions> = {
  admin: { read: true, write: true, delete: true },
  editor: { read: true, write: true, delete: false },
  viewer: { read: true, write: false, delete: false },
};

for (const [role, perms] of Object.entries(rolePermissions)) {
  console.log(\`\${role}: read=\${perms.read}, write=\${perms.write}, delete=\${perms.delete}\`);
}

// Exclude: remove types from a union
type AllTypes = string | number | boolean | null | undefined;
type NonNullable2 = Exclude<AllTypes, null | undefined>;
// Result: string | number | boolean

const val: NonNullable2 = "hello"; // null not allowed
console.log("\\nNon-nullable value:", val);

// Extract: keep only matching types
type Primitives = string | number | boolean | object | Function;
type JustStrOrNum = Extract<Primitives, string | number>;

const extracted: JustStrOrNum = 42;
console.log("Extracted:", extracted);

// Practical: exclude specific literal types
type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
type SafeMethod = Exclude<HttpMethod, "DELETE">;
const method: SafeMethod = "GET";
console.log("Safe method:", method);`,
    },
    {
      id: 'returntype-parameters',
      title: 'ReturnType & Parameters',
      content: `
        <p>These utility types extract type information from function types:</p>
        <ul>
          <li><code>ReturnType&lt;F&gt;</code> — extracts the return type of a function type</li>
          <li><code>Parameters&lt;F&gt;</code> — extracts the parameter types as a tuple</li>
        </ul>
      `,
      initialCode: `function createUser(
  username: string,
  age: number,
  isAdmin: boolean,
) {
  return {
    username,
    age,
    isAdmin,
    createdAt: new Date(),
  };
}

// Extract the return type
type UserType = ReturnType<typeof createUser>;

const user: UserType = {
  username: "alice",
  age: 30,
  isAdmin: true,
  createdAt: new Date(),
};
console.log("User:", user.username, user.age);

// Extract parameter types as a tuple
type CreateUserParams = Parameters<typeof createUser>;
// Result: [string, number, boolean]

const args: CreateUserParams = ["bob", 25, false];
const user2 = createUser(...args);
console.log("User2:", user2.username, user2.age);

// Useful for wrapper functions
function withLogging<F extends (...a: any[]) => any>(
  fn: F,
  ...args: Parameters<F>
): ReturnType<F> {
  console.log("Calling with args:", args);
  const result = fn(...args);
  console.log("Result:", result);
  return result;
}

function add(a: number, b: number): number {
  return a + b;
}

withLogging(add, 3, 4);`,
    },
  ],
};
