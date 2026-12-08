class User {
    firstName: string;
    lastName: string;
    age: number;

    constructor(firstName: string, lastName: string, age: number) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
    }

    greet() {
        return `Hello ${this.firstName} ${this.lastName}`;
    }

    getAge() {
        return this.age;
    }
}

//Create instances of the User class
let user1 = new User('John', 'Doe', 30);
let user2 = new User('Jane', 'Smith', 25);



console.log(user1.greet())
console.log(user1.getAge())

console.log(user2.greet()); // Hello John Doe
console.log(user2.getAge()); // Hello Jane Smith