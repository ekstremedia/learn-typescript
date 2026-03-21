import { Chapter } from '../types/index.ts';

export const narrowingChapter: Chapter = {
  id: 'narrowing',
  title: 'Type Narrowing',
  pages: [
    {
      id: 'typeof-guards',
      title: 'typeof Guards',
      content: `
        <p>Type narrowing is the process of refining a broad type to a more specific one. The most common way is using <code>typeof</code> checks.</p>
        <p>TypeScript understands <code>typeof</code> checks and automatically narrows the type inside the guarded block:</p>
        <ul>
          <li><code>typeof x === "string"</code></li>
          <li><code>typeof x === "number"</code></li>
          <li><code>typeof x === "boolean"</code></li>
          <li><code>typeof x === "object"</code> (includes <code>null</code>!)</li>
        </ul>
        <p>See the <a href="https://www.typescriptlang.org/docs/handbook/2/narrowing.html" target="_blank" rel="noopener">Handbook — Narrowing</a>.</p>
      `,
      initialCode: `function describe(value: string | number | boolean): string {
  if (typeof value === "string") {
    // TypeScript knows value is string here
    return \`String of length \${value.length}: "\${value}"\`;
  } else if (typeof value === "number") {
    // TypeScript knows value is number here
    return \`Number: \${value.toFixed(2)}\`;
  } else {
    // TypeScript knows value is boolean here
    return \`Boolean: \${value ? "true" : "false"}\`;
  }
}

console.log(describe("hello"));
console.log(describe(3.14159));
console.log(describe(true));

// typeof with unknown
function processInput(input: unknown): void {
  if (typeof input === "string") {
    console.log("Got string:", input.toUpperCase());
  } else if (typeof input === "number") {
    console.log("Got number:", input * 2);
  } else {
    console.log("Got something else:", input);
  }
}

processInput("typescript");
processInput(21);
processInput(null);`,
    },
    {
      id: 'truthiness',
      title: 'Truthiness Narrowing',
      content: `
        <p>TypeScript uses JavaScript's truthiness rules to narrow types. Checking if a value is truthy eliminates <code>null</code>, <code>undefined</code>, <code>0</code>, <code>""</code>, and <code>false</code> from the type.</p>
        <p>Common patterns:</p>
        <ul>
          <li><code>if (value)</code> — removes falsy types</li>
          <li><code>if (value != null)</code> — removes <code>null</code> and <code>undefined</code></li>
          <li><code>value && value.prop</code> — safe property access</li>
        </ul>
      `,
      initialCode: `// Narrowing away null/undefined
function printLength(str: string | null | undefined): void {
  if (str) {
    // str is narrowed to string (null and undefined removed)
    console.log(\`Length of "\${str}": \${str.length}\`);
  } else {
    console.log("No string provided");
  }
}

printLength("hello");
printLength(null);
printLength(undefined);

// Using != null to narrow
function double(val: number | null): number {
  if (val != null) {
    return val * 2;
  }
  return 0;
}

console.log("double(5):", double(5));
console.log("double(null):", double(null));

// Array check + truthiness
function firstItem(arr?: string[]): string {
  if (arr && arr.length > 0) {
    return arr[0];
  }
  return "(empty)";
}

console.log("first:", firstItem(["a", "b", "c"]));
console.log("first:", firstItem([]));
console.log("first:", firstItem());`,
    },
    {
      id: 'type-predicates',
      title: 'Type Predicates',
      content: `
        <p>A type predicate is a return type annotation of the form <code>param is Type</code>. It tells TypeScript that if the function returns <code>true</code>, the parameter is of that specific type.</p>
        <p>Type predicates are useful for creating custom type guard functions that encapsulate complex checks.</p>
        <p>See the <a href="https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates" target="_blank" rel="noopener">Handbook — Type Predicates</a>.</p>
      `,
      initialCode: `interface Fish {
  swim: () => string;
}

interface Bird {
  fly: () => string;
}

// Type predicate: "pet is Fish"
function isFish(pet: Fish | Bird): pet is Fish {
  return "swim" in pet;
}

function move(pet: Fish | Bird): void {
  if (isFish(pet)) {
    console.log(pet.swim()); // TypeScript knows it's Fish
  } else {
    console.log(pet.fly()); // TypeScript knows it's Bird
  }
}

const nemo: Fish = { swim: () => "Swimming in the sea!" };
const tweety: Bird = { fly: () => "Flying in the sky!" };

move(nemo);
move(tweety);

// Filter with type predicate
const pets: (Fish | Bird)[] = [
  { swim: () => "Goldfish swimming" },
  { fly: () => "Parrot flying" },
  { swim: () => "Salmon swimming" },
  { fly: () => "Eagle flying" },
];

// isFish as a filter narrows the resulting array type
const fishes = pets.filter(isFish);
console.log("\\nFish only:");
fishes.forEach((f) => console.log(" ", f.swim()));`,
    },
    {
      id: 'in-operator',
      title: 'The in Operator',
      content: `
        <p>The <code>in</code> operator checks if a property exists on an object. TypeScript uses this to narrow union types — if a property is unique to one member, checking for it narrows accordingly.</p>
        <ul>
          <li><code>"property" in obj</code> — narrows to types that have that property</li>
          <li>Works well with discriminated unions and heterogeneous unions</li>
        </ul>
      `,
      initialCode: `interface Car {
  drive(): string;
  honk(): string;
}

interface Boat {
  sail(): string;
  anchor(): string;
}

interface Plane {
  fly(): string;
  land(): string;
}

type Vehicle = Car | Boat | Plane;

function operate(vehicle: Vehicle): void {
  if ("drive" in vehicle) {
    console.log(vehicle.drive());
    console.log(vehicle.honk());
  } else if ("sail" in vehicle) {
    console.log(vehicle.sail());
    console.log(vehicle.anchor());
  } else {
    console.log(vehicle.fly());
    console.log(vehicle.land());
  }
}

const car: Car = {
  drive: () => "Driving on the road",
  honk: () => "Beep beep!",
};

const boat: Boat = {
  sail: () => "Sailing the seas",
  anchor: () => "Dropping anchor",
};

const plane: Plane = {
  fly: () => "Flying through clouds",
  land: () => "Landing on runway",
};

operate(car);
operate(boat);
operate(plane);`,
    },
  ],
};
