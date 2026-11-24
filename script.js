
function showMessage(){


let a=10;
var b=20;
const c=30;
// Data Types in JavaScript
// 1, primitive : number,string , boolean , nul, undefined , bigit , symbol

//1,Number 
let d=40;
console.log(d);
//2. String
let str="Hello World";
let str1='Hello World';
let str2=`hello World`;
console.log(typeof str);
console.log(typeof str1);
console.log(typeof str2);

//3. Boolean
let isTrue=true;
console.log(isTrue);
console.log(typeof isTrue);

//4. Null
let isValid=null;
let age=27;
if(age>=18){
    isValid=true;
}
console.log(isValid);
console.log(typeof isvalid);

//5.Undefined
let isAvailable;
console.log(isAvailable);
console.log(typeof isAvailable);

//symbol
let sym=Symbol("Hello");
console.log(sym);
console.log(typeof sym);
//symbol is a unique and immutable primitive value and may be used as the key of an Object property.

//BigInt
let bigInt=BigInt(1234567890123456789012345678901234567890);
console.log(bigInt);
console.log(typeof bigInt);

//2..primitive  : object, array, function

//object
let person={
    name:"John",
    age:30,
    isStudent:false,
    college:"Sri Eshwar College of Engineering",
    address:{
        city:"Coimbatore",
        state:"Tamil Nadu",
    }, 
    contactNumbers:9876543210,
};
person.college="Sree Eshwar College of Engineering";
delete person.isStudent;
person.isGraduate=false;
console.log(person);
console.log(typeof person);

// array
const numbers=[1,2,3,4,5];
//let age=new Array(5);
for(let i=0;i<numbers.length;i++){
    console.log(numbers[i]);
}

//built in array methods
//1.push
numbers.push(6);
for(let i=0;i<numbers.length;i++){
    console.log(numbers[i]);
}

//2.unshift
numbers.unshift(0);
for(let i=0;i<numbers.length;i++){
    console.log(numbers[i]);
}

//3.pop
numbers.pop();
numbers.pop();
for(let i=0;i<numbers.length;i++){
    console.log(numbers[i]);
}

//4.shift
numbers.shift();
for(let i=0;i<numbers.length;i++)
{
    console.log(numbers[i]);
}

//includes
console.log(numbers.includes(3));

//indexOf
console.log(numbers.indexOf(3));

//slice
const slicedArray=numbers.slice(2,4);
console.log(slicedArray);

//functions
function name(){
    console.log("Hello World");
}
name();name();name();

function add(a,b){
    return a+b;
}
console.log(add(5, 10));

function print(b){
    return "Hello "+b;
}
console.log(print("Mahi"));
console.log(print("Dhev"));

//arrow function
const multiply=(a,b)=>{
    return a*b;
}
console.log(multiply(5,10));

//callback function
function nameprint(name,callback){
    console.log( "Hello "+name);
    callback();
}
function sayGoodBye(){
    console.log("Good Bye");
}
nameprint("Mahi",sayGoodBye);

//asynchronous programming
console.log("Task 1");
setTimeout(()=>{
    console.log("Task 2");
}, 2000);
console.log("Task 3");


}
