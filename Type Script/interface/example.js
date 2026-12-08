"use strict";
function printUser(user) {
    console.log(`Name: ${user.name}, Age: ${user.age}`);
}
function printUser2(user) {
    console.log(`Name: ${user.name}, Age: ${user.age}`);
}
printUser({ name: 'John', age: 30 });
printUser2({ name: 'John' });
