class User {
    name: string
    static totalUsers:number=0;
    constructor(name: string) {
        this.name = name;
        User.totalUsers++;
    }
    getName() {
        return this.name;
    }
    static getTotalUser(){
        return User.totalUsers;
    }
}

// let totalUsers = 0;

// function createUser(name: string) {
//     totalUsers++;
//     return new User(name)
// }

const user1 = new User('Alice ');
const user2 = new User ('Bob');
const user3 = new User('yuvan ');
const user4 = new User ('shankar');
console.log(user1.getName())
console.log(user2.getName())
console.log(user3.getName());
console.log(user4.getName());
console.log(User.getTotalUser());