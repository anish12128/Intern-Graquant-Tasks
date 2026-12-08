"use strict";
class Person {
    fristName;
    lastName;
    age;
    constructor(firstName, lastName, age) {
        this.fristName = firstName;
        this.lastName = lastName;
        this.age = age;
    }
    greet() {
        return `Hello, ${this.fristName} ${this.lastName}`;
    }
    getAge() {
        return this.age;
    }
}
class User extends Person {
    constructor(firstName, lastName, age) {
        super(firstName, lastName, age);
    }
}
class Admin extends Person {
    role;
    constructor(firstName, lastName, age, role) {
        super(firstName, lastName, age);
        this.role = role;
    }
    greet() {
        return `Hello, ${this.fristName}${this.lastName}${this.role}`;
    }
    manageUsers() {
        return `Managing users with role ${this.role}`;
    }
}
let user1 = new User('John', 'Doe', 25);
let admin1 = new Admin('Alice', 'Smith', 35, 'Adminstrator');
console.log(user1.greet());
console.log(user1.getAge());
console.log(admin1.greet());
console.log(admin1.getAge());
console.log(admin1.manageUsers());
