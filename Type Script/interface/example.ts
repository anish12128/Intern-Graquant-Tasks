interface User{
    name:string;
    age?:number ;

}

function printUser(user: User) {
    console.log(`Name: ${user.name}, Age: ${user.age}`);
}

function printUser2(user: User) {
    console.log(`Name: ${user.name}, Age: ${user.age}`);
}

printUser({ name: 'John', age: 30 });
printUser2({ name: 'John' });