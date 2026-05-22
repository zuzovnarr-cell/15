// 1
class Animal {
    constructor(name, age) { this.name = name; this.age = age; }
    eat() { console.log(`${this.name} ест корм`); }
    sleep() { console.log(`${this.name} спит в своей будке`); }
}

class Dog extends Animal {
    constructor(name, age, breed) { super(name, age); this.breed = breed; }
    eat() { console.log(`${this.name} (${this.breed}) с удовольствием грызёт косточку`); }
    bark() { console.log(`${this.name}: Гав-гав-гав!`); }
    run() { console.log(`${this.name} бежит за мячиком`); }
}

const dog = new Dog("Рекс", 3, "Немецкая овчарка");
dog.eat(); dog.bark(); dog.sleep(); dog.run();
console.log(`Dog instanceof Animal: ${dog instanceof Animal}`);

// 2
class Vehicle {
    constructor(brand, model, year) { this.brand = brand; this.model = model; this.year = year; }
    displayInfo() { console.log(`Транспорт: ${this.brand} ${this.model}, ${this.year} год`); }
    start() { console.log(`${this.brand} ${this.model} заведён`); }
}

class Car extends Vehicle {
    constructor(brand, model, year, doors) { super(brand, model, year); this.doors = doors; }
    displayInfo() { super.displayInfo(); console.log(`Количество дверей: ${this.doors}`); }
    honk() { console.log(`${this.brand}: Бип-бип!`); }
}

new Car("Toyota", "Camry", 2022, 4).displayInfo();
new Car("Honda", "Civic", 2023, 4).honk();

// 3
class Person {
    constructor(name, age) { this.name = name; this.age = age; }
    greet() { console.log(`Здравствуйте, я ${this.name}, мне ${this.age} лет`); }
    walk() { console.log(`${this.name} идёт пешком`); }
}

class Student extends Person {
    constructor(name, age, course) { super(name, age); this.course = course; }
    greet() { console.log(`Я студент ${this.name}, учусь на ${this.course} курсе`); }
    study() { console.log(`${this.name} готовится к экзаменам`); }
}

class Teacher extends Person {
    constructor(name, age, subject) { super(name, age); this.subject = subject; }
    greet() { console.log(`Я преподаватель ${this.name}, веду ${this.subject}`); }
    teach() { console.log(`${this.name} объясняет новую тему`); }
}

new Student("Анна", 20, 3).greet();
new Teacher("Михаил Иванович", 35, "Математика").greet();
new Student("Пётр", 19, 2).study();

// 4
const animal = new Animal("Барсик", 2);
const car2 = new Car("BMW", "X5", 2024, 5);

console.log(`animal instanceof Animal: ${animal instanceof Animal}`);
console.log(`animal instanceof Dog: ${animal instanceof Dog}`);
console.log(`car2 instanceof Vehicle: ${car2 instanceof Vehicle}`);
console.log(`car2 instanceof Car: ${car2 instanceof Car}`);
console.log(`car2.start()`);
car2.start();

// 5
class BaseAnimal {
    constructor(name) { this.name = name; }
    makeSound() { console.log(`${this.name} издаёт какой-то звук`); }
    breathe() { console.log(`${this.name} дышит воздухом`); }
}

class Mammal extends BaseAnimal {
    makeSound() { console.log(`${this.name} (млекопитающее) издаёт характерный звук`); }
    feedMilk() { console.log(`${this.name} кормит детёнышей молоком`); }
}

class Shepherd extends Mammal {
    makeSound() { console.log(`${this.name}: Гав-гав! Я пасу овец`); }
    guard() { console.log(`${this.name} охраняет территорию`); }
}

const shepherd = new Shepherd("Бобик");
shepherd.makeSound();
shepherd.breathe();
shepherd.feedMilk();
shepherd.guard();
console.log(`Shepherd instanceof Mammal: ${shepherd instanceof Mammal}`);
console.log(`Shepherd instanceof BaseAnimal: ${shepherd instanceof BaseAnimal}`);