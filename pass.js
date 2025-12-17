// // ways to create object 
// // 1. Object Literal
// // 2. object constructor

// const bcrypt = require("bcryptjs");

// async function hash() {
//   const hashed = await bcrypt.hash("shree123", 10);
//   console.log(hashed);
// }
// hash();



// // callback 

// function abc(fn){
//     console.log("inside abc function");
//     fn();
// }

// function fn(){
//     console.log("inside fn function");
// }
// abc(fn); // passing function as argument  // callback function

// for(let i=0;i<arr.length;i++){
//     for(let j=i+1;j<arr.length;j++){
//         if(arr[i]===arr[j]){
//             console.log("duplicate element is ",arr[i]);
//         }
// }}

// arr.sort();
// console.log(arr);

// for(let i=0;i<arr.length-1;i++){
//     if(arr[i]===arr[i+1]){
//         console.log("duplicate element is ",arr[i]);
//     }
// }
// let str = "I am shree am";

// console.log(str.includes("zz"))

// console.log(str.indexOf("am"));

// const str1 = "sh";
// const str2 = "ree";
// const str3 = str1&& str2;
// console.log(str3);

// [a] = [1,2,3];
// console.log(a);

// let arr = ['A','B','C','D','A','B'];
// console.log(arr[-1]);
// console.log(arr.indexOf('B',-2));

// const arr =[2,100,5,200];
// console.log(arr.sort((a,b)=>a-b).reverse());

// let arr1 = [[1,2],[3,4],[5,6]];
// console.log(arr1.length);

// let arr2 = [,,,];
// console.log(arr2.length);

// let arr3 =[{name:"shree",rollno:20}, {name:"ram",rollno:30},{name:"mohan",rollno:25}];

// console.log(arr3.filter((std)=> std.rollno===30));

// let abc=2;
// let a = !--abc;
// let b = !--abc;
// console.log(a);
// console.log(b);

// function sum(){
//     console.log('hey');
//     return 2+2;
    
// }
// function square(){
//     console.log('hello');
//     return 4*4;
// }
// function multiply(){
//     console.log('multiply');
//     return 3*3;
// }
// let a = (sum(),square(),multiply());
// console.log(a);

// const os = require('os')

// console.log(os.networkInterfaces())

// console.log(os.cpus())

// const fs = require('fs');

// let contentFile = fs.readFileSync('fs.txt');

// console.log(''+ contentFile);

// const arr = [ 1,2,3,4,5];

// console.log(Array.isArray(arr));

// console.log(![]);

// let str ="hello";
// let res =  str.split("")
// console.log(res);

// let reversed = "";
// for(let i=0;i<str.length;i++){
//     reversed = str[i]+reversed;
//     console.log(reversed)
// }
// console.log(reversed);

let num1=0;
let num2=1;
let num;
for(let i=0;i<5;i++){
    console.log(num1);

num = num1 + num2;    // 0+1    
num1=num2;              //1=1
num2=num;   
        // num2=1
}



