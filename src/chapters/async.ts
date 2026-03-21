import { Chapter } from '../types/index.ts';

export const asyncChapter: Chapter = {
  id: 'async',
  title: 'Async/Await',
  pages: [
    {
      id: 'promise-types',
      title: 'Promise Types',
      content: `
        <p>In TypeScript, promises are typed with <code>Promise&lt;T&gt;</code> where <code>T</code> is the type of the resolved value.</p>
        <ul>
          <li><code>Promise&lt;string&gt;</code> — resolves to a string</li>
          <li><code>Promise&lt;void&gt;</code> — resolves with no value</li>
          <li>You can create promises with <code>new Promise&lt;T&gt;()</code> or <code>Promise.resolve(value)</code></li>
        </ul>
        <p>See the <a href="https://www.typescriptlang.org/docs/handbook/release-notes/typescript-1-6.html#async-functions" target="_blank" rel="noopener">TypeScript Async Functions docs</a>.</p>
      `,
      initialCode: `// Creating typed promises
function fetchUserName(id: number): Promise<string> {
  return new Promise((resolve) => {
    // Simulate async operation
    setTimeout(() => {
      const users: Record<number, string> = {
        1: "Alice",
        2: "Bob",
        3: "Charlie",
      };
      resolve(users[id] ?? "Unknown");
    }, 100);
  });
}

// Promise.resolve for immediate values
function getCachedValue(): Promise<number> {
  return Promise.resolve(42);
}

// Using .then()
fetchUserName(1).then((userName) => {
  console.log("Fetched user:", userName);
});

getCachedValue().then((val) => {
  console.log("Cached value:", val);
});

// Promise that resolves to an object
interface ApiResponse<T> {
  data: T;
  status: number;
}

function mockFetch(): Promise<ApiResponse<string[]>> {
  return Promise.resolve({
    data: ["TypeScript", "JavaScript", "Rust"],
    status: 200,
  });
}

mockFetch().then((response) => {
  console.log("Status:", response.status);
  console.log("Languages:", response.data.join(", "));
});`,
    },
    {
      id: 'async-functions',
      title: 'Async Functions',
      content: `
        <p>Async functions automatically return a <code>Promise</code>. Use <code>await</code> inside them to pause execution until a promise resolves.</p>
        <ul>
          <li>An <code>async</code> function returning <code>T</code> has type <code>Promise&lt;T&gt;</code></li>
          <li><code>await</code> unwraps the promise — you get <code>T</code> directly</li>
          <li>Makes asynchronous code read like synchronous code</li>
        </ul>
      `,
      initialCode: `// Simulate an async API call
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

interface UserData {
  id: number;
  displayName: string;
  score: number;
}

async function getUser(id: number): Promise<UserData> {
  await delay(50);
  return { id, displayName: \`User_\${id}\`, score: Math.floor(Math.random() * 100) };
}

async function getUserRank(user: UserData): Promise<string> {
  await delay(50);
  if (user.score >= 90) return "Gold";
  if (user.score >= 70) return "Silver";
  return "Bronze";
}

// Chaining async calls
async function displayProfile(id: number): Promise<void> {
  console.log("Loading profile...");

  const user = await getUser(id);
  console.log(\`User: \${user.displayName} (score: \${user.score})\`);

  const rank = await getUserRank(user);
  console.log(\`Rank: \${rank}\`);
}

// async function returns a Promise
displayProfile(1).then(() => {
  console.log("Profile loaded!");
});`,
    },
    {
      id: 'error-handling',
      title: 'Error Handling',
      content: `
        <p>Use <code>try/catch</code> with async/await to handle errors. In TypeScript, caught errors are typed as <code>unknown</code> by default (with <code>useUnknownInCatchVariables</code>).</p>
        <ul>
          <li>Always narrow the error type before accessing properties.</li>
          <li>Create custom error classes for domain-specific errors.</li>
          <li>Use <code>instanceof</code> to check error types.</li>
        </ul>
      `,
      initialCode: `// Custom error classes
class NotFoundError extends Error {
  constructor(public resource: string, public resourceId: number) {
    super(\`\${resource} with id \${resourceId} not found\`);
  }
}

class ValidationError extends Error {
  constructor(public field: string, message: string) {
    super(message);
  }
}

async function findItem(id: number): Promise<string> {
  if (id < 0) {
    throw new ValidationError("id", "ID must be positive");
  }
  if (id > 100) {
    throw new NotFoundError("Item", id);
  }
  return \`Item_\${id}\`;
}

async function safeFind(id: number): Promise<void> {
  try {
    const result = await findItem(id);
    console.log("Found:", result);
  } catch (error: unknown) {
    // Narrow the error type
    if (error instanceof NotFoundError) {
      console.log(\`Not found: \${error.resource} #\${error.resourceId}\`);
    } else if (error instanceof ValidationError) {
      console.log(\`Validation error on \${error.field}: \${error.message}\`);
    } else if (error instanceof Error) {
      console.log("Unexpected error:", error.message);
    }
  }
}

// Test different error scenarios
async function run(): Promise<void> {
  await safeFind(42);
  await safeFind(-1);
  await safeFind(999);
}

run();`,
    },
    {
      id: 'promise-all',
      title: 'Promise.all & Concurrency',
      content: `
        <p>Use <code>Promise.all</code> to run multiple promises concurrently. TypeScript correctly infers a tuple of result types.</p>
        <ul>
          <li><code>Promise.all([p1, p2])</code> — waits for all, returns results in order</li>
          <li><code>Promise.allSettled()</code> — waits for all, never rejects, returns status objects</li>
          <li><code>Promise.race()</code> — resolves/rejects with the first settled promise</li>
        </ul>
      `,
      initialCode: `function fetchName(): Promise<string> {
  return new Promise((resolve) =>
    setTimeout(() => resolve("Alice"), 50),
  );
}

function fetchAge(): Promise<number> {
  return new Promise((resolve) =>
    setTimeout(() => resolve(30), 30),
  );
}

function fetchTags(): Promise<string[]> {
  return new Promise((resolve) =>
    setTimeout(() => resolve(["ts", "dev"]), 40),
  );
}

// Promise.all — TypeScript infers [string, number, string[]]
async function loadAll(): Promise<void> {
  const [userName, age, tags] = await Promise.all([
    fetchName(),
    fetchAge(),
    fetchTags(),
  ]);

  console.log(\`Name: \${userName}, Age: \${age}\`);
  console.log(\`Tags: \${tags.join(", ")}\`);
}

// Promise.allSettled — never rejects
async function loadSafe(): Promise<void> {
  const results = await Promise.allSettled([
    Promise.resolve("success"),
    Promise.reject(new Error("oops")),
    Promise.resolve(42),
  ]);

  console.log("\\nallSettled results:");
  results.forEach((result, i) => {
    if (result.status === "fulfilled") {
      console.log(\`  [\${i}] fulfilled: \${result.value}\`);
    } else {
      console.log(\`  [\${i}] rejected: \${result.reason.message}\`);
    }
  });
}

loadAll().then(() => loadSafe());`,
    },
  ],
};
