"use strict";
// 1 - tipo de objeto para funções
console.log(" === tipo de objeto para funções ==");
function showProductDetails(product) {
    console.log(`O nome do produto é ${product.name}, seu preço é R$${product.price}`);
    if (product.isAvailable) {
        console.log('Este produto está disponível!');
    }
}
const shirt1 = {
    name: 'Camisa',
    price: 29.99,
    isAvailable: true,
};
showProductDetails(shirt1);
// 2 - propriedade opcional em interface
console.log(" === propriedade opcional em interface ==");
function showUserDetails(user) {
    console.log(`E-mail do usuário: ${user.email}`);
    if (user.role) {
        console.log(`Sua função no sistema é de: ${user.role}`);
    }
}
const u1 = { email: 'matheus@teste.com', role: 'Admin' };
const u2 = { email: 'joao@teste.com' };
showUserDetails(u1);
showUserDetails(u2);
// 3 - readonly
console.log(" === readonly ==");
const fusca = {
    brand: 'Vw',
    wheels: 4,
};
// 4 - index signature
console.log(" === index signature ==");
let coords = {
    x: 10,
};
coords.y = 15;
console.log(coords);
const arr1 = [1, 2, 3];
// 5 - extending types
console.log(" === extending types ==");
const goku = {
    name: 'Goku',
    age: 50,
    superpowers: ['Kamehameha', 'Genki Dama'],
};
console.log(goku);
// 6 - intersection types
console.log(" === intersection types ==");
const arnold = {
    name: 'Arnold',
    type: 'Shotgun',
    caliber: 12,
};
console.log(arnold);
// 7 - read only array
console.log(" === read only array ==");
let myArray = ['Maçã', 'Laranja', 'Pêra'];
myArray.forEach((item) => {
    console.log('Fruta: ' + item);
});
myArray = myArray.map((item) => {
    return `Fruta: ${item}`;
});
console.log(myArray);
// 8 - tuplas
console.log(" === tuplas ==");
const myNumberArray = [1, 2, 3, 4, 5];
const anotherUser = ['Matheus', 30];
anotherUser[1] = 'João';
console.log(anotherUser);
// 9 - tuplas com readonly
console.log(" === tuplas com readonly ==");
function showNumbers(numbers) {
    // numbers[0] = 10
    console.log(numbers[0]);
    console.log(numbers[1]);
}
showNumbers([1, 2]);
