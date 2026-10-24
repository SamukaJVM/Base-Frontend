// 1 - O tipo number
console.log(" === O tipo number ==");

let x: number = 10
x = 15
console.log(typeof x)

const y: number = 3.14329492349
console.log(y.toPrecision(3))

// 2 - O tipo string
console.log(" === O tipo string ==");

const firstName: string = 'Matheus'
console.log(firstName.toUpperCase())

const lastName: string = 'Battisti'

let fullName: string
fullName = firstName + ' ' + lastName
console.log(fullName)

// 3 - O tipo boolean
console.log(" === O tipo boolean ==");
let a: boolean = true

console.log(typeof a)
a = false

// 4 - inference e annotation
console.log(" === inference e annotation ==");

const ann: string = 'Teste'
const inf = 'Testando'
console.log(ann)
console.log(inf)

// 5 - compile automatico
console.log(" === compile automatico ==");

let q = 10
console.log(q)

q = 11
console.log(q)