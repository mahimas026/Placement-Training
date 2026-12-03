// function greet(name,callback){
//     console.log('Hello ' + name);
//     callback();
// }
// function sayBye(){
//     console.log("Good Bye");
// }
// greet('John', sayBye);

// const myPromise = new Promise((resolve, reject) => {
//     let success = true;
//     if (success) {
//         resolve("Promise resolved successfully!");
//     }
//     else {
//         reject("Promise rejected!");
//     }
// });

// const myPromise = new Promise((resolve, reject) => {
//     resolve("Promise resolved successfully!");
// });
// myPromise.then((result) => {
//     console.log(result);
// });

// function getData() {
//     return new Promise((resolve, reject) => {
//         reject(" Unable to fetch data");
//     });
// }
// async function displayData() {
//     try {
//         const result = await getData();
//         console.log(result);
//     } catch (error) {
//         console.error(error);
//     }
// }
// displayData();    

