var myString : string = 'Hello, TypeScript!';
var myNUmber : number = 42;
var myBoolean : boolean = true;

myString = myNUmber; // Error: Type 'number' is not assignable to type 'string'
myBoolean = myString; // Error: Type 'string' is not assignable to type 'boolean'
myNumber = myBoolean; // Error: Type 'boolean' is not assignable to type 'number'

console.log(myString);