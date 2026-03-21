import { Chapter } from '../types/index.ts';

export const modulesChapter: Chapter = {
  id: 'modules',
  title: 'Modules & Namespaces',
  pages: [
    {
      id: 'import-export',
      title: 'Import & Export Syntax',
      content: `
        <p>TypeScript uses the ES module system. Every file with a top-level <code>import</code> or <code>export</code> is treated as a module.</p>
        <ul>
          <li><code>export</code> makes a declaration available to other modules.</li>
          <li><code>import</code> brings in declarations from other modules.</li>
          <li>Named exports: <code>export function foo() {}</code> / <code>import { foo } from './mod'</code></li>
          <li>You can rename on import: <code>import { foo as bar } from './mod'</code></li>
        </ul>
        <p>Since code runs in a sandbox, we'll demonstrate the <strong>patterns</strong> using objects that mimic modules.</p>
        <p>See the <a href="https://www.typescriptlang.org/docs/handbook/2/modules.html" target="_blank" rel="noopener">Handbook — Modules</a>.</p>
      `,
      initialCode: `// In a real project, these would be in separate files:

// --- mathUtils.ts ---
// export function add(a: number, b: number): number { return a + b; }
// export function multiply(a: number, b: number): number { return a * b; }
// export const PI = 3.14159;

// --- app.ts ---
// import { add, multiply, PI } from './mathUtils';

// Simulating module behavior with an object:
const mathUtils = (() => {
  function add(a: number, b: number): number {
    return a + b;
  }
  function multiply(a: number, b: number): number {
    return a * b;
  }
  const PI = 3.14159;
  return { add, multiply, PI };
})();

// Using the "imported" values
const { add, multiply, PI } = mathUtils;

console.log("add(2, 3):", add(2, 3));
console.log("multiply(4, 5):", multiply(4, 5));
console.log("PI:", PI);
console.log("Circle area (r=5):", multiply(PI, multiply(5, 5)).toFixed(2));

// Type-only imports (no runtime cost):
// import type { User } from './types';
// This imports only the type, stripped at compile time

interface User {
  id: number;
  label: string;
}

const currentUser: User = { id: 1, label: "Alice" };
console.log("User:", currentUser);`,
    },
    {
      id: 'default-exports',
      title: 'Default vs Named Exports',
      content: `
        <p>Modules can have one <strong>default export</strong> alongside any number of <strong>named exports</strong>.</p>
        <ul>
          <li>Default: <code>export default class Foo {}</code> / <code>import Foo from './mod'</code></li>
          <li>Named: <code>export class Bar {}</code> / <code>import { Bar } from './mod'</code></li>
          <li>You can import both: <code>import Foo, { Bar } from './mod'</code></li>
          <li>The TypeScript community generally prefers named exports for better tooling support and refactoring.</li>
        </ul>
      `,
      initialCode: `// --- logger.ts (default export) ---
// export default class Logger {
//   log(msg: string) { console.log(msg); }
// }
// export function createLogger(prefix: string): Logger { ... }

// --- app.ts ---
// import Logger, { createLogger } from './logger';

// Simulating default + named exports:
const loggerModule = (() => {
  class Logger {
    constructor(private prefix: string) {}

    log(msg: string): void {
      console.log(\`[\${this.prefix}] \${msg}\`);
    }

    warn(msg: string): void {
      console.log(\`[\${this.prefix}] WARN: \${msg}\`);
    }
  }

  // Named export
  function createLogger(prefix: string): Logger {
    return new Logger(prefix);
  }

  // Default export is the class itself
  return {
    default: Logger,
    createLogger,
  };
})();

// Using default import
const Logger = loggerModule.default;
// Using named import
const { createLogger } = loggerModule;

const appLogger = createLogger("App");
const dbLogger = new Logger("DB");

appLogger.log("Application started");
appLogger.warn("High memory usage");
dbLogger.log("Connected to database");
dbLogger.log("Query executed in 42ms");`,
    },
    {
      id: 're-exports',
      title: 'Re-exports & Barrel Files',
      content: `
        <p>Re-exports let you collect and re-export items from other modules, creating a clean public API. A file that does this is often called a <strong>barrel file</strong> (commonly <code>index.ts</code>).</p>
        <ul>
          <li><code>export { foo } from './mod'</code> — re-export a named export</li>
          <li><code>export * from './mod'</code> — re-export everything</li>
          <li><code>export { default as Foo } from './mod'</code> — re-export a default as named</li>
          <li><code>export type { MyType } from './mod'</code> — re-export only the type</li>
        </ul>
        <p>Below we simulate a barrel file pattern that organizes related modules.</p>
      `,
      initialCode: `// Project structure:
// src/
//   models/
//     user.ts      -> export interface User { ... }
//     product.ts   -> export interface Product { ... }
//     order.ts     -> export interface Order { ... }
//     index.ts     -> barrel file re-exporting all

// --- models/index.ts (barrel file) ---
// export { User } from './user';
// export { Product } from './product';
// export { Order, OrderStatus } from './order';
// export type { OrderSummary } from './order';

// Simulating the barrel pattern:
const models = (() => {
  // From user.ts
  interface User {
    id: number;
    userName: string;
  }

  // From product.ts
  interface Product {
    sku: string;
    title: string;
    price: number;
  }

  // From order.ts
  type OrderStatus = "pending" | "shipped" | "delivered";

  interface Order {
    orderId: string;
    user: User;
    items: Product[];
    status: OrderStatus;
  }

  return { } as {
    User: User;
    Product: Product;
    Order: Order;
    OrderStatus: OrderStatus;
  };
})();

// Now consumers can import from one place:
// import { User, Product, Order } from './models';

// Demonstrating the types in action:
interface User { id: number; userName: string }
interface Product { sku: string; title: string; price: number }
type OrderStatus = "pending" | "shipped" | "delivered";
interface Order {
  orderId: string;
  user: User;
  items: Product[];
  status: OrderStatus;
}

const order: Order = {
  orderId: "ORD-001",
  user: { id: 1, userName: "alice" },
  items: [
    { sku: "WDG-01", title: "Widget", price: 9.99 },
    { sku: "GDG-01", title: "Gadget", price: 24.99 },
  ],
  status: "shipped",
};

console.log(\`Order \${order.orderId} for \${order.user.userName}\`);
console.log(\`Status: \${order.status}\`);
console.log("Items:");
order.items.forEach((item) =>
  console.log(\`  \${item.title} (\${item.sku}): $\${item.price}\`),
);
const total = order.items.reduce((sum, p) => sum + p.price, 0);
console.log(\`Total: $\${total.toFixed(2)}\`);`,
    },
  ],
};
