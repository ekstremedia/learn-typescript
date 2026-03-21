import { Chapter } from '../types/index.ts';

export const classesChapter: Chapter = {
  id: 'classes',
  title: 'Classes',
  pages: [
    {
      id: 'class-basics',
      title: 'Class Basics',
      content: `
        <p>TypeScript classes add type annotations and visibility modifiers on top of JavaScript classes. Properties must be declared with types before use.</p>
        <ul>
          <li>Declare properties with types at the top of the class.</li>
          <li>The constructor initializes properties.</li>
          <li>Methods can have typed parameters and return types.</li>
        </ul>
        <p>See the <a href="https://www.typescriptlang.org/docs/handbook/2/classes.html" target="_blank" rel="noopener">Handbook — Classes</a>.</p>
      `,
      initialCode: `class Rectangle {
  width: number;
  height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  area(): number {
    return this.width * this.height;
  }

  perimeter(): number {
    return 2 * (this.width + this.height);
  }

  describe(): string {
    return \`Rectangle(\${this.width}x\${this.height})\`;
  }
}

const rect = new Rectangle(10, 5);
console.log(rect.describe());
console.log("Area:", rect.area());
console.log("Perimeter:", rect.perimeter());

// Parameter properties shorthand
class Point {
  constructor(
    public x: number,
    public y: number,
  ) {}

  distanceTo(other: Point): number {
    return Math.sqrt(
      (this.x - other.x) ** 2 + (this.y - other.y) ** 2,
    );
  }
}

const p1 = new Point(0, 0);
const p2 = new Point(3, 4);
console.log(\`Distance: \${p1.distanceTo(p2)}\`);`,
    },
    {
      id: 'access-modifiers',
      title: 'Access Modifiers',
      content: `
        <p>TypeScript provides three access modifiers to control visibility:</p>
        <ul>
          <li><code>public</code> — accessible anywhere (the default)</li>
          <li><code>private</code> — accessible only within the class itself</li>
          <li><code>protected</code> — accessible within the class and its subclasses</li>
        </ul>
        <p>You can also use <code>readonly</code> to prevent reassignment after construction.</p>
      `,
      initialCode: `class BankAccount {
  public readonly accountId: string;
  private balance: number;
  protected ownerName: string;

  constructor(accountId: string, ownerName: string, initial: number) {
    this.accountId = accountId;
    this.ownerName = ownerName;
    this.balance = initial;
  }

  public deposit(amount: number): void {
    this.balance += amount;
    console.log(\`Deposited \${amount}. Balance: \${this.balance}\`);
  }

  public withdraw(amount: number): boolean {
    if (amount > this.balance) {
      console.log("Insufficient funds!");
      return false;
    }
    this.balance -= amount;
    console.log(\`Withdrew \${amount}. Balance: \${this.balance}\`);
    return true;
  }

  public getBalance(): number {
    return this.balance;
  }
}

class SavingsAccount extends BankAccount {
  private interestRate: number;

  constructor(id: string, owner: string, initial: number, rate: number) {
    super(id, owner, initial);
    this.interestRate = rate;
  }

  applyInterest(): void {
    const interest = this.getBalance() * this.interestRate;
    this.deposit(interest);
    // Can access protected ownerName from subclass
    console.log(\`Interest applied for \${this.ownerName}\`);
  }
}

const savings = new SavingsAccount("SAV-001", "Alice", 1000, 0.05);
savings.deposit(500);
savings.applyInterest();
console.log("Final balance:", savings.getBalance());`,
    },
    {
      id: 'abstract-classes',
      title: 'Abstract Classes',
      content: `
        <p>Abstract classes are base classes that cannot be instantiated directly. They can contain:</p>
        <ul>
          <li><code>abstract</code> methods — must be implemented by subclasses</li>
          <li>Concrete methods — shared implementation inherited by subclasses</li>
        </ul>
        <p>Abstract classes are useful for defining a common contract while sharing some implementation.</p>
      `,
      initialCode: `abstract class Shape {
  constructor(public color: string) {}

  // Abstract: subclasses must implement
  abstract area(): number;
  abstract describe(): string;

  // Concrete: shared by all subclasses
  summary(): string {
    return \`\${this.describe()} [color: \${this.color}, area: \${this.area().toFixed(2)}]\`;
  }
}

class Circle extends Shape {
  constructor(
    color: string,
    public radius: number,
  ) {
    super(color);
  }

  area(): number {
    return Math.PI * this.radius ** 2;
  }

  describe(): string {
    return \`Circle(r=\${this.radius})\`;
  }
}

class Square extends Shape {
  constructor(
    color: string,
    public side: number,
  ) {
    super(color);
  }

  area(): number {
    return this.side ** 2;
  }

  describe(): string {
    return \`Square(s=\${this.side})\`;
  }
}

// const shape = new Shape("red"); // Error! Can't instantiate abstract

const shapes: Shape[] = [
  new Circle("red", 5),
  new Square("blue", 4),
  new Circle("green", 3),
];

shapes.forEach((s) => console.log(s.summary()));`,
    },
    {
      id: 'implements-interface',
      title: 'Implementing Interfaces',
      content: `
        <p>Classes can implement interfaces using the <code>implements</code> keyword. This ensures the class satisfies the interface contract.</p>
        <ul>
          <li>A class can implement multiple interfaces.</li>
          <li>The class must provide all properties and methods declared in the interface.</li>
          <li>Interfaces only check structure — they don't add any runtime code.</li>
        </ul>
      `,
      initialCode: `interface Serializable {
  serialize(): string;
}

interface Validatable {
  isValid(): boolean;
}

class Email implements Serializable, Validatable {
  constructor(
    public to: string,
    public subject: string,
    public body: string,
  ) {}

  serialize(): string {
    return JSON.stringify({
      to: this.to,
      subject: this.subject,
      body: this.body,
    });
  }

  isValid(): boolean {
    return (
      this.to.includes("@") &&
      this.subject.length > 0 &&
      this.body.length > 0
    );
  }
}

const email = new Email(
  "bob@example.com",
  "Hello!",
  "How are you?",
);

console.log("Valid:", email.isValid());
console.log("Serialized:", email.serialize());

// Can use the interface as a type
function save(item: Serializable): void {
  console.log("Saving:", item.serialize());
}

function check(item: Validatable): void {
  console.log("Is valid:", item.isValid());
}

save(email);
check(email);`,
    },
  ],
};
