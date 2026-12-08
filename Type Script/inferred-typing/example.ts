
var myString ='Hello, TypeScript!'; 
var myNumber = 42;
var myBoolean = true;

myString = myNumber; // Error: Type 'number' is not assignable to type 'string'
myBoolean = myString; // Error: Type 'string' is not assignable to type 'boolean'
myNumber = myBoolean; // Error: Type 'boolean' is not assignable to type 'number'

console.log(myString);