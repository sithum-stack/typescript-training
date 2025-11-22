// ============================================
// 06: CLASSES - Object-Oriented TypeScript
// ============================================

export {};

console.log("🏛️ Exercise 6: Classes\n");

// ============================================
// PART 1: Basic Class
// ============================================

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  greet(): string {
    return `Hello, I'm ${this.name} and I'm ${this.age} years old`;
  }
}

const person1 = new Person("Alice", 25);
console.log(person1.greet());

// ✅ TODO 1: Create your own class
// Create a class 'Car' with:
// - brand (string)
// - model (string)
// - year (number)
// - constructor
// - getInfo(): string method
// Create 2 car instances

// Your code here:


// ============================================
// PART 2: Access Modifiers (public, private, protected)
// ============================================

class BankAccount {
  public accountNumber: string;    // Accessible everywhere
  private balance: number;          // Only within this class
  protected pin: number;            // Within class and subclasses

  constructor(accountNumber: string, initialBalance: number, pin: number) {
    this.accountNumber = accountNumber;
    this.balance = initialBalance;
    this.pin = pin;
  }

  public deposit(amount: number): void {
    if (amount > 0) {
      this.balance += amount;
      console.log(`Deposited $${amount}. New balance: $${this.balance}`);
    }
  }

  public withdraw(amount: number): void {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
      console.log(`Withdrew $${amount}. New balance: $${this.balance}`);
    } else {
      console.log("Insufficient funds");
    }
  }

  public getBalance(): number {
    return this.balance;
  }

  protected verifyPin(pin: number): boolean {
    return this.pin === pin;
  }
}

const account = new BankAccount("123-456", 1000, 1234);
account.deposit(500);
account.withdraw(200);
console.log("Balance:", account.getBalance());
// account.balance = 9999; // ❌ Error: balance is private

// ✅ TODO 2: Access modifiers practice
// Create a class 'User' with:
// - public username (string)
// - private password (string)
// - protected email (string)
// - public login(username: string, password: string): boolean
// - private hashPassword(password: string): string
// - public changePassword(oldPassword: string, newPassword: string): boolean

// Your code here:


// ============================================
// PART 3: Shorthand Constructor (Parameter Properties)
// ============================================

class Product {
  constructor(
    public id: number,
    public name: string,
    private price: number
  ) {}

  getPrice(): number {
    return this.price;
  }

  setPrice(price: number): void {
    if (price > 0) {
      this.price = price;
    }
  }
}

const product = new Product(1, "Laptop", 999);
console.log("\nProduct:", product.name, "$" + product.getPrice());

// ✅ TODO 3: Use parameter properties
// Create a class 'Book' using parameter properties:
// - public id: number
// - public title: string
// - public author: string
// - private price: number
// Add getPrice() and applyDiscount(percentage: number) methods

// Your code here:


// ============================================
// PART 4: Getters and Setters
// ============================================

class Temperature {
  private _celsius: number = 0;

  get celsius(): number {
    return this._celsius;
  }

  set celsius(value: number) {
    if (value < -273.15) {
      throw new Error("Temperature below absolute zero!");
    }
    this._celsius = value;
  }

  get fahrenheit(): number {
    return (this._celsius * 9/5) + 32;
  }

  set fahrenheit(value: number) {
    this._celsius = (value - 32) * 5/9;
  }
}

const temp = new Temperature();
temp.celsius = 25;
console.log("\nTemp:", temp.celsius + "°C =", temp.fahrenheit + "°F");

temp.fahrenheit = 77;
console.log("Temp:", temp.celsius + "°C =", temp.fahrenheit + "°F");

// ✅ TODO 4: Getters and setters
// Create a class 'Rectangle' with:
// - private _width and _height
// - getters and setters for width and height (validate > 0)
// - getter for area (calculated property)
// - getter for perimeter (calculated property)

// Your code here:


// ============================================
// PART 5: Static Members
// ============================================

class MathUtils {
  static PI: number = 3.14159;
  static E: number = 2.71828;

  static circleArea(radius: number): number {
    return this.PI * radius * radius;
  }

  static circleCircumference(radius: number): number {
    return 2 * this.PI * radius;
  }
}

console.log("\nCircle area:", MathUtils.circleArea(5));
console.log("Circle circumference:", MathUtils.circleCircumference(5));
// No need to create an instance!

// ✅ TODO 5: Static members
// Create a class 'StringUtils' with static methods:
// - reverse(str: string): string
// - isPalindrome(str: string): boolean
// - countVowels(str: string): number
// - capitalize(str: string): string
// Test all methods WITHOUT creating an instance

// Your code here:


// ============================================
// PART 6: Readonly Properties
// ============================================

class User {
  readonly id: number;
  readonly createdAt: Date;
  name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
    this.createdAt = new Date();
  }

  updateName(newName: string): void {
    this.name = newName;  // ✅ OK
  }
}

const user = new User(1, "John");
user.updateName("Jane");  // ✅ OK
// user.id = 2;  // ❌ Error: readonly
// user.createdAt = new Date();  // ❌ Error: readonly

console.log("\nUser:", user);

// ✅ TODO 6: Readonly properties
// Create a class 'Order' with:
// - readonly orderId (string)
// - readonly orderDate (Date)
// - status (string - can change)
// - items (array - can be modified)
// - updateStatus(newStatus: string): void

// Your code here:


// ============================================
// PART 7: Inheritance
// ============================================

class Animal {
  constructor(public name: string) {}

  makeSound(): string {
    return "Some sound";
  }

  move(): string {
    return `${this.name} is moving`;
  }
}

class Dog extends Animal {
  constructor(name: string, public breed: string) {
    super(name);
  }

  makeSound(): string {
    return "Woof! Woof!";
  }

  fetch(): string {
    return `${this.name} is fetching the ball`;
  }
}

class Cat extends Animal {
  constructor(name: string, public color: string) {
    super(name);
  }

  makeSound(): string {
    return "Meow!";
  }

  scratch(): string {
    return `${this.name} is scratching`;
  }
}

const dog = new Dog("Buddy", "Golden Retriever");
const cat = new Cat("Whiskers", "Gray");

console.log("\n" + dog.makeSound());
console.log(dog.fetch());
console.log(cat.makeSound());
console.log(cat.scratch());

// ✅ TODO 7: Inheritance practice
// Create classes:
// - Vehicle (brand: string, model: string, year: number)
//   - start(): string
//   - stop(): string
// - Car extends Vehicle (doors: number)
//   - honk(): string
// - Motorcycle extends Vehicle (type: string)
//   - wheelie(): string
// Create instances and test all methods

// Your code here:


// ============================================
// PART 8: Abstract Classes
// ============================================

abstract class Shape {
  constructor(public name: string) {}

  abstract area(): number;
  abstract perimeter(): number;

  describe(): string {
    return `This is a ${this.name} with area ${this.area()}`;
  }
}

class Circle extends Shape {
  constructor(public radius: number) {
    super("Circle");
  }

  area(): number {
    return Math.PI * this.radius * this.radius;
  }

  perimeter(): number {
    return 2 * Math.PI * this.radius;
  }
}

class Rectangle2 extends Shape {
  constructor(public width: number, public height: number) {
    super("Rectangle");
  }

  area(): number {
    return this.width * this.height;
  }

  perimeter(): number {
    return 2 * (this.width + this.height);
  }
}

const circle = new Circle(5);
const rectangle = new Rectangle2(4, 6);

console.log("\n" + circle.describe());
console.log(rectangle.describe());

// ✅ TODO 8: Abstract classes
// Create abstract class 'Employee':
// - name: string, salary: number
// - abstract calculateBonus(): number
// - abstract getRole(): string
// - getDetails(): string (implemented)
//
// Create concrete classes:
// - Manager extends Employee (bonus = 20% of salary)
// - Developer extends Employee (bonus = 15% of salary)
// - Intern extends Employee (bonus = 5% of salary)

// Your code here:


// ============================================
// PART 9: Implementing Interfaces
// ============================================

interface Printable {
  print(): string;
}

interface Saveable {
  save(): void;
}

class Document implements Printable, Saveable {
  constructor(public title: string, public content: string) {}

  print(): string {
    return `Printing: ${this.title}\n${this.content}`;
  }

  save(): void {
    console.log(`Saving document: ${this.title}`);
  }
}

const doc = new Document("Report", "This is the report content");
console.log("\n" + doc.print());
doc.save();

// ✅ TODO 9: Implement interfaces
// Create interfaces:
// - Drawable { draw(): string }
// - Colorable { setColor(color: string): void, getColor(): string }
//
// Create class 'Square' that implements both:
// - constructor(size: number)
// - private color: string = "black"
// - draw(): string (returns drawing representation)
// - setColor and getColor implementations

// Your code here:


// ============================================
// CHALLENGE: Build a Library System 💪
// ============================================

// ✅ TODO 10: Complete Library System
// Build a library management system:
//
// 1. Abstract class 'LibraryItem':
//    - readonly id, title, year
//    - abstract checkout(): boolean
//    - abstract return(): void
//    - getInfo(): string
//
// 2. Class 'Book' extends LibraryItem:
//    - author: string, pages: number
//    - private isCheckedOut: boolean
//    - implement checkout and return
//
// 3. Class 'Magazine' extends LibraryItem:
//    - issue: number, publisher: string
//    - private isCheckedOut: boolean
//    - implement checkout and return
//
// 4. Class 'DVD' extends LibraryItem:
//    - director: string, duration: number
//    - private isCheckedOut: boolean
//    - implement checkout and return
//
// 5. Class 'Library':
//    - private items: LibraryItem[]
//    - addItem(item: LibraryItem): void
//    - findById(id: string): LibraryItem | undefined
//    - listAvailableItems(): LibraryItem[]
//
// 6. Create a library with multiple items and test all functionality

// Your code here:


// ============================================
// SELF-CHECK: Answer These Questions
// ============================================

/*
1. What's the difference between private and protected?
   Your answer:

2. When should you use abstract classes?
   Your answer:

3. What are the benefits of getters and setters?
   Your answer:

4. When should you use static members?
   Your answer:

5. How does inheritance help organize code?
   Your answer:
*/

console.log("\n🎉 Exercise 6 Complete! Move to 08-generics.ts");
