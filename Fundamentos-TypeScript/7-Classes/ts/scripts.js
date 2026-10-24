"use strict";
// 1 - campos em classes
console.log(" === campos em classes ==");
class User2 {
    name;
    age;
}
const matheus = new User2();
matheus.name = "Matheus";
console.log(matheus);
// 2 - constructor
console.log(" === constructor ==");
class NewUser {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
const joao = new NewUser("João", 20);
console.log(joao);
// 3 - campo readonly
console.log(" === campo readonly ==");
class Car {
    name;
    wheels1 = 4;
    constructor(name) {
        this.name = name;
    }
}
const fusca1 = new Car("Fusca");
console.log(fusca1.wheels1);
// 4 - herança e super
console.log(" === herança e super ==");
class Machine {
    name;
    constructor(name) {
        this.name = name;
    }
}
class KillerMachine extends Machine {
    guns;
    constructor(name, guns) {
        super(name);
        this.guns = guns;
    }
}
const destroyer = new KillerMachine("Destroyer", 4);
console.log(destroyer);
// 5 - métodos
console.log(" === métodos ==");
class Dwarf {
    name;
    constructor(name) {
        this.name = name;
    }
    greeting() {
        console.log("Hey Stranger!");
    }
}
const jimmy = new Dwarf("Jimmy");
jimmy.greeting();
// 6 - this
console.log(" === this ==");
class Truck1 {
    model;
    hp;
    constructor(model, hp) {
        this.model = model;
        this.hp = hp;
    }
    showDetails() {
        console.log(`Caminhão do modelo: ${this.model}, que tem ${this.hp} cavalos de potência.`);
    }
}
const myTruck = new Truck1("Volvo", 400);
myTruck.showDetails();
// 7 - getter
console.log(" === getter ==");
class Person {
    name;
    surname;
    constructor(name, surname) {
        this.name = name;
        this.surname = surname;
    }
    get fullName() {
        return this.name + " " + this.surname;
    }
}
const matheus1 = new Person("Matheus", "Battisti");
console.log(matheus1.fullName);
// 8 - setter
console.log(" === setter ==");
class Coords {
    x;
    y;
    set fillX(x) {
        if (x === 0) {
            return;
        }
        this.x = x;
        console.log("X inserido com sucesso!");
    }
    set fillY(y) {
        if (y === 0) {
            return;
        }
        this.y = y;
        console.log("Y inserido com sucesso!");
    }
}
const myCoords = new Coords();
myCoords.fillX = 15;
myCoords.fillY = 0;
console.log(myCoords);
// 9 - implements
console.log(" === implements ==");
class blogPost {
    title;
    constructor(title) {
        this.title = title;
    }
    itemTitle() {
        return `O título do post é: ${this.title}`;
    }
}
const myPost = new blogPost("Hello World");
console.log(myPost.itemTitle());
// 10 - override de métodos
console.log(" === override de métodos ==");
class Base {
    someMethod() {
        console.log("Alguma coisa!");
    }
}
class Nova extends Base {
    someMethod() {
        console.log("Outra coisa!");
    }
}
const myNewClass = new Nova();
myNewClass.someMethod();
// 11 - public
console.log(" === public ==");
class C11 {
    x = 10;
}
const cInstance = new C11();
console.log(cInstance.x);
// 12 - protected
console.log(" === protected ==");
class D {
    x = 10;
    protectedMethod() {
        console.log("Estou protegido!");
    }
}
class E extends D {
    showX() {
        console.log("X: " + this.x);
    }
    useMethod() {
        this.protectedMethod();
    }
}
class F extends D {
}
const eInstance = new E();
eInstance.showX();
eInstance.useMethod();
const fInstance = new F();
// 13 - private
console.log(" === private ==");
class PrivateClass {
    name = "Private";
    showName() {
        console.log(this.name);
    }
    privateMethod() {
        console.log("Sou privado!");
    }
    showPrivateMethodResult() {
        this.privateMethod();
    }
}
const pClass = new PrivateClass();
pClass.showName();
pClass.showPrivateMethodResult();
// 14 - static members
console.log(" === static members ==");
class StaticMembers {
    static prop = "Teste static";
    static staticMethod() {
        console.log("Este método é static!");
    }
}
console.log(StaticMembers.prop);
StaticMembers.staticMethod();
// 15 - generic class
console.log(" === generic class ==");
class Item {
    first;
    second;
    constructor(first, second) {
        this.first = first;
        this.second = second;
    }
    get showFirst() {
        return `O first é: ${this.first}`;
    }
}
const newItem = new Item("caixa", "surpresa");
console.log(newItem.showFirst);
// 16 - parameter properties
console.log(" === parameter properties ==");
class ParameterClass {
    name;
    qty;
    price;
    constructor(name, qty, price) {
        this.name = name;
        this.qty = qty;
        this.price = price;
        this.name = name;
        this.qty = qty;
    }
    get showQty() {
        return `Qtd total: ${this.qty}`;
    }
    get showPrice() {
        return `Preço: R$${this.price}`;
    }
}
const newShirt = new ParameterClass("Camisa", 5, 19.99);
console.log(newShirt.showQty);
// 17 - class expression
console.log(" === class expression ==");
const myClass = class {
    name;
    constructor(name) {
        this.name = name;
    }
};
const pessoa = new myClass("Jones");
console.log(pessoa.name);
// 18 - abstract class
console.log(" === abstract class ==");
class AbstractTest {
}
class AbstractExample extends AbstractTest {
    name;
    constructor(name) {
        super();
        this.name = name;
    }
    showName() {
        console.log(`O nome é: ${this.name}`);
    }
}
const newObjAbstract = new AbstractExample("Josias");
newObjAbstract.showName();
// 19 - relacoes entre classes
console.log(" === relacoes entre classes ==");
class Dog1 {
    name;
    breed;
}
class Cat1 {
    name;
    lives;
}
// const doguinho: Dog1 = new Cat1()
