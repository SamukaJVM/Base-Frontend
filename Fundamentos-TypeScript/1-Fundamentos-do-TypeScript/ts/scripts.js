"use strict";
// 1 - O tipo number
console.log(" === O tipo number ==");
let x = 10;
x = 15;
console.log(typeof x);
const y = 3.14329492349;
console.log(y.toPrecision(3));
// 2 - O tipo string
console.log(" === O tipo string ==");
const firstName = 'Matheus';
console.log(firstName.toUpperCase());
const lastName = 'Battisti';
let fullName;
fullName = firstName + ' ' + lastName;
console.log(fullName);
// 3 - O tipo boolean
console.log(" === O tipo boolean ==");
let a = true;
console.log(typeof a);
a = false;
console.log(a);
// 4 - inference e annotation
console.log(" === inference e annotation ==");
const ann = 'Teste';
const inf = 'Testando';
console.log(ann);
console.log(inf);
// 5 - compile automatico
console.log(" === compile automatico ==");
let q = 10;
console.log(q);
q = 11;
console.log(q);
