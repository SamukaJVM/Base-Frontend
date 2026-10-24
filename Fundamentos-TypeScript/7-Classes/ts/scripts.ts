// 1 - campos em classes
console.log(" === campos em classes ==");

class User2 {
  name!: string
  age!: number
}

const matheus = new User2()

matheus.name = "Matheus"

console.log(matheus)

// 2 - constructor
console.log(" === constructor ==");

class NewUser {
  name: string
  age: number

  constructor(name: string, age: number) {
    this.name = name
    this.age = age
  }
}

const joao = new NewUser("João", 20)

console.log(joao)


// 3 - campo readonly
console.log(" === campo readonly ==");

class Car {
  name: string
  readonly wheels1 = 4

  constructor(name: string) {
    this.name = name
  }
}

const fusca1 = new Car("Fusca")

console.log(fusca1.wheels1)

// 4 - herança e super
console.log(" === herança e super ==");

class Machine {
  name: string

  constructor(name: string) {
    this.name = name
  }
}

class KillerMachine extends Machine {
  guns: number

  constructor(name: string, guns: number) {
    super(name)
    this.guns = guns
  }
}

const destroyer = new KillerMachine("Destroyer", 4)

console.log(destroyer)

// 5 - métodos
console.log(" === métodos ==");

class Dwarf {
  name: string

  constructor(name: string) {
    this.name = name
  }

  greeting() {
    console.log("Hey Stranger!")
  }
}

const jimmy = new Dwarf("Jimmy")

jimmy.greeting()

// 6 - this
console.log(" === this ==");

class Truck1 {
  model: string
  hp: number

  constructor(model:string, hp: number) {
    this.model = model
    this.hp = hp
  }

  showDetails() {
    console.log(`Caminhão do modelo: ${this.model}, que tem ${this.hp} cavalos de potência.`)
  }
}

const myTruck = new Truck1("Volvo", 400)

myTruck.showDetails()

// 7 - getter
console.log(" === getter ==");

class Person {
  name: string
  surname: string

  constructor(name: string, surname: string) {
    this.name= name
    this.surname = surname
  }

  get fullName() {
    return this.name + " " + this.surname
  }
}

const matheus1 = new Person("Matheus", "Battisti")
console.log(matheus1.fullName)

// 8 - setter
console.log(" === setter ==");

class Coords {
  x!: number
  y!: number

  set fillX(x: number) {
    if(x === 0) {
      return
    }

    this.x = x
    console.log("X inserido com sucesso!")

  }

  set fillY(y: number) {
    if(y === 0) {
      return
    }

    this.y =y
    console.log("Y inserido com sucesso!")

  }
} 

const myCoords = new Coords()

myCoords.fillX = 15

myCoords.fillY = 0

console.log(myCoords)


// 9 - implements
console.log(" === implements ==");

interface showTitle {
  itemTitle(): string
}

class blogPost implements showTitle {

  title: string

  constructor(title: string) {
    this.title = title
  }

  itemTitle() {
    return `O título do post é: ${this.title}`
  }
}

const myPost = new blogPost("Hello World")

console.log(myPost.itemTitle())

// 10 - override de métodos
console.log(" === override de métodos ==");

class Base {
  someMethod() {
    console.log("Alguma coisa!")
  }
}

class Nova extends Base {
  someMethod() {
    console.log("Outra coisa!")
  }
}

const myNewClass = new Nova()

myNewClass.someMethod()

// 11 - public
console.log(" === public ==");

class C11 {
  public x: number = 10
}

const cInstance = new C11()

console.log(cInstance.x)

// 12 - protected
console.log(" === protected ==");

class D {
  protected x: number = 10

  protected protectedMethod() {
    console.log("Estou protegido!")
  }
}

class E extends D {

  showX() {
    console.log("X: " + this.x)
  }

  useMethod() {
    this.protectedMethod()
  }

}

class F extends D {
}

const eInstance = new E()

eInstance.showX()
eInstance.useMethod()

const fInstance = new F()

// 13 - private
console.log(" === private ==");

class PrivateClass {
  private name: string = "Private"

  showName() {
    console.log(this.name)
  }

  private privateMethod() {
    console.log("Sou privado!")
  }

  showPrivateMethodResult() {
    this.privateMethod()
  }
}

const pClass = new PrivateClass()

pClass.showName()
pClass.showPrivateMethodResult()

// 14 - static members
console.log(" === static members ==");

class StaticMembers {

  static prop: string = "Teste static"

  static staticMethod() {
    console.log("Este método é static!")
  }
}

console.log(StaticMembers.prop)
StaticMembers.staticMethod()

// 15 - generic class
console.log(" === generic class ==");

class Item<T, U> {
  first: T
  second: U

  constructor(first: T, second: U) {
    this.first = first
    this.second = second
  }

  get showFirst() {
    return `O first é: ${this.first}`
  }
}

const newItem = new Item("caixa", "surpresa")

console.log(newItem.showFirst)


// 16 - parameter properties
console.log(" === parameter properties ==");

class ParameterClass {
  constructor(public name: string, private qty: number, private price: number) {
    this.name = name
    this.qty = qty
  }

  get showQty() {
    return `Qtd total: ${this.qty}` 
  }

  get showPrice() {
    return `Preço: R$${this.price}`
  }
}

const newShirt = new ParameterClass("Camisa", 5, 19.99)
console.log(newShirt.showQty)

// 17 - class expression
console.log(" === class expression ==");

const myClass = class<T> {
  name: T

  constructor (name: T) {
    this.name = name
  }
} 

const pessoa = new myClass("Jones")
console.log(pessoa.name)

// 18 - abstract class
console.log(" === abstract class ==");

abstract class AbstractTest {
  abstract showName(): void
}

class AbstractExample extends AbstractTest {
  name: string

  constructor(name: string) {
    super()
    this.name = name
  }

  showName() {
    console.log(`O nome é: ${this.name}`)
  }
}

const newObjAbstract = new AbstractExample("Josias")

newObjAbstract.showName()

// 19 - relacoes entre classes
console.log(" === relacoes entre classes ==");

class Dog1 {
    name!: string
    breed!: string
}

class Cat1 {
    name!: string
    lives!: number
}

// const doguinho: Dog1 = new Cat1()