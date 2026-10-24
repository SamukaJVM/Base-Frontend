// 1 - exemplo decorator
console.log(" === exemplo decorator ==");

function myDecorator() {
    console.log("Iniciando o decorator!")
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        console.log("myDecorator(): executado");
        console.log(target)
        console.log(propertyKey)
        console.log(descriptor)
    };
}


class MyClass {

    @myDecorator()
    testing() {
        console.log("Terminando execução do método")
    }
}

const myObj1 = new MyClass()

myObj1.testing()

// 2 - multiplos decorators
console.log(" === multiplos decorators ==");

function anco() {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        console.log("Executou a")
    };
}

function beta() {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        console.log("Executou b")
    };
}

class MultipleClass {

    @anco()
    @beta()
    testing() {
        console.log("Terminando execução do método")
    }
}

const multiple = new MultipleClass()

multiple.testing()

// 3 - class decorator
console.log(" === class decorator ==");

function classDec(constructor: Function) {
    console.log(constructor)
    if (constructor.name === "User3") {
        console.log("Criando usuário!")
    }
}

@classDec
class User3 {
    name

    constructor(name: string) {
        this.name = name
    }
}

const mateus = new User3("Matheus")

// 4 - method decorator
console.log(" === method decorator ==");

function enumerable(value: boolean) {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        descriptor.enumerable = value;
    };
}

class Machine1 {
    name

    constructor(name: string) {
        this.name = name
    }

    @enumerable(false)
    showName() {
        return `O nome da máquina é: ${this.name}`
    }
}

const trator = new Machine1("Trator")

console.log(trator)

// 5 - acessor decorator
console.log(" === acessor decorator ==");

class Monster {
    name?
    age?

    constructor(name: string, age: number) {
        this.name = name
        this.age = age
    }

    @enumerable(true)
    get showName() {
        return `Nome do monstro: ${this.name}`
    }

    @enumerable(false)
    get showAge() {
        return `Idade do monstro: ${this.age}`
    }
}

const charmander = new Monster("Charmander", 10)

console.log(charmander)

// 6 - property decorator
console.log(" === property decorator ==");

function formatNumber() {
    return function (target: Object, propertyKey: string) {
        let value: string;

        const getter = function () {
            return value;
        };
        const setter = function (newVal: string) {
            value = newVal.padStart(5, "0")
        };

        Object.defineProperty(target, propertyKey, {
            set: setter,
            get: getter
        });
    }
}

class IDentidade {
    @formatNumber()
    id

    constructor(id: string) {
        this.id = id
    }
}

const newItem1 = new IDentidade("1")

console.log(newItem1.id)

// 7 - exemplo real de class decorator
console.log(" === class decorator ==");

function createdDate(created: Function) {
    created.prototype.createdAt = new Date();
}

@createdDate
class Book {
    id

    constructor(id: number) {
        this.id = id
    }
}

@createdDate
class Pendrive {
    id

    constructor(id: number) {
        this.id = id
    }
}

const newBook = new Book(1)

console.log(newBook)

// 8 - exemplo real method decorator
console.log(" === method decorator ==");

function checkIfUserPosted() {
    return function (
        target: Object,
        key: string | symbol,
        descriptor: PropertyDescriptor
    ) {
        const childFunction = descriptor.value;
        descriptor.value = function (...args: any[]) {
            if (args[1] === true) {
                console.log("Usuário já postou!")
                return null;
            } else {
                return childFunction.apply(this, args);
            }
        }
        target.toString = function () {
            console.log("target.toString()")
            return this.toString()
        }
        key.toString = function () {
            console.log("key.toString()")
            return key.toString()
        }
        return descriptor;
    };
}

class Post {
    alreadyPosted = false

    @checkIfUserPosted()
    post(content: string, alreadyPosted: boolean) {
        this.alreadyPosted = true
        console.log(`Post do usuário: ${content}`)
    }
}

const somePost = new Post()

somePost.post("Meu primeiro post!", somePost.alreadyPosted)

somePost.post("Meu segundo post!", somePost.alreadyPosted)


// 9 - exemplo real property decorator
console.log(" === property decorator ==");

function Max(limit: number) {
    return function (target: Object, propertyKey: string) {
        let value: string;
        const getter = function () {
            return value;
        };
        const setter = function (newVal: string) {
            if (newVal.length > limit) {
                console.log(`O valor deve ter no máximo ${limit} dígitos.`)
                return
            }
            else {
                value = newVal;
            }
        };
        Object.defineProperty(target, propertyKey, {
            get: getter,
            set: setter
        });
    }
}

class Admin {
    @Max(10)
    username

    constructor(username: string) {
        this.username = username
    }
}

let pedro = new Admin("pedroadmin123")
let lee = new Admin("lee")