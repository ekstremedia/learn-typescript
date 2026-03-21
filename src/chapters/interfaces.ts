import { Chapter } from '../types/index.ts';

export const interfacesChapter: Chapter = {
  id: 'interfaces',
  title: 'Interfaces & Type Aliases',
  pages: [
    {
      id: 'defining-interfaces',
      title: 'Defining Interfaces',
      content: `
        <p>Interfaces are one of TypeScript's core tools for defining the shape of objects. They describe what properties and methods an object must have.</p>
        <p>Key features of interface properties:</p>
        <ul>
          <li><code>propertyName: type</code> — a required property</li>
          <li><code>propertyName?: type</code> — an optional property</li>
          <li><code>readonly propertyName: type</code> — a property that can't be reassigned after creation</li>
        </ul>
        <p>See the <a href="https://www.typescriptlang.org/docs/handbook/2/objects.html" target="_blank" rel="noopener">TypeScript Handbook — Object Types</a> for more.</p>
      `,
      initialCode: `interface User {
  readonly id: number;
  username: string;
  email: string;
  age?: number; // optional
}

const alice: User = {
  id: 1,
  username: "alice",
  email: "alice@example.com",
  age: 28,
};

const bob: User = {
  id: 2,
  username: "bob",
  email: "bob@example.com",
  // age is optional, so we can omit it
};

console.log("Alice:", alice.username, alice.age);
console.log("Bob:", bob.username, bob.age);

// readonly prevents reassignment:
// alice.id = 99; // Error!

// Interfaces can also describe function signatures
interface Formatter {
  (input: string): string;
}

const shout: Formatter = (input) => input.toUpperCase();
console.log(shout("hello"));`,
    },
    {
      id: 'type-aliases',
      title: 'Type Aliases vs Interfaces',
      content: `
        <p>Type aliases create a name for any type, not just objects. They use the <code>type</code> keyword.</p>
        <p>Key differences between <code>type</code> and <code>interface</code>:</p>
        <ul>
          <li><strong>Interfaces</strong> can be extended with <code>extends</code> and merged via declaration merging.</li>
          <li><strong>Type aliases</strong> can represent unions, tuples, primitives, and mapped types — things interfaces cannot.</li>
          <li>For object shapes, either works. The community often prefers <code>interface</code> for public APIs.</li>
        </ul>
        <p>See the <a href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces" target="_blank" rel="noopener">Handbook — Type Aliases vs Interfaces</a>.</p>
      `,
      initialCode: `// Type alias for a primitive
type ID = string | number;

// Type alias for a tuple
type Coordinate = [number, number];

// Type alias for an object (works like interface)
type Product = {
  title: string;
  price: number;
};

// Interface for a similar object
interface ProductInterface {
  title: string;
  price: number;
}

// Both work the same way for objects
const item1: Product = { title: "Widget", price: 9.99 };
const item2: ProductInterface = { title: "Gadget", price: 19.99 };

console.log("Product:", item1.title, item1.price);
console.log("Product:", item2.title, item2.price);

// Type aliases can do things interfaces can't:
const userId: ID = "abc-123";
const point: Coordinate = [10, 20];
console.log("ID:", userId);
console.log("Point:", point);

// Type alias for a union of literal types
type Direction = "north" | "south" | "east" | "west";
const heading: Direction = "north";
console.log("Heading:", heading);`,
    },
    {
      id: 'extending-interfaces',
      title: 'Extending Interfaces',
      content: `
        <p>Interfaces can extend other interfaces to build up more complex types from simpler ones. Use the <code>extends</code> keyword.</p>
        <ul>
          <li>An interface can extend multiple interfaces at once.</li>
          <li>Type aliases can achieve similar composition using intersection (<code>&amp;</code>).</li>
        </ul>
        <p>See the <a href="https://www.typescriptlang.org/docs/handbook/2/objects.html#extending-types" target="_blank" rel="noopener">Handbook — Extending Types</a>.</p>
      `,
      initialCode: `interface Animal {
  species: string;
  sound: string;
}

interface Pet extends Animal {
  petName: string;
  owner: string;
}

// Pet requires all properties from Animal + its own
const dog: Pet = {
  species: "Canis familiaris",
  sound: "Woof",
  petName: "Rex",
  owner: "Alice",
};

console.log(\`\${dog.petName} (\${dog.species}) says \${dog.sound}\`);

// Extending multiple interfaces
interface Trackable {
  location: string;
}

interface ServiceAnimal extends Pet, Trackable {
  role: string;
}

const guideDog: ServiceAnimal = {
  species: "Canis familiaris",
  sound: "Woof",
  petName: "Buddy",
  owner: "Bob",
  location: "City Center",
  role: "Guide dog",
};

console.log(\`\${guideDog.petName}: \${guideDog.role} at \${guideDog.location}\`);

// Same thing with type aliases and intersection
type Tagged = Animal & { tag: string };
const taggedAnimal: Tagged = {
  species: "Cat",
  sound: "Meow",
  tag: "A-001",
};
console.log(\`Tagged: \${taggedAnimal.species} [\${taggedAnimal.tag}]\`);`,
    },
  ],
};
