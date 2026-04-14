//!!!!!!!!!!!!!!!!!!!!!!!!!!!
// function add(a,b){
//     return a+b;  
// }
// let addres = add(10,20)
// console.log(addres);


// function sub(a){
//     return 100-a;
// }
// let subres = sub(addres);
// console.log(subres);


// function multiply(a,b){
//     return a*b;
// } 
// let mulres = multiply(addres,subres);
// console.log(mulres);


// function div(a){
//     return a/10;
// }
// let divres = div(addres);
// console.log(divres);
//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

// !!!!!!!!!!!!!!!!!!!!!!!!!!!!
// let a = function greet(){
//     return "Hii I am function";
    
// }
// console.log(a())
// let as = a();
// console.log(as)
//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!



//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// let ret = (function demo(a){
//     console.log(a);
    
//     console.log("this is iife function");
//     return "this is return stmt"
// })
// (10);
// console.log(ret);
//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!


//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
//? arrow function
// let a = (a,b) => {
//     console.log(a+b);  
// }
// a();


// let b = (a,b) => a+b;
// console.log(10,20);

// let c = $ => $;
// console.log(c(20));
//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

// let add = (a,b) => a+b;
// let addres = add(10,20);
// console.log(addres);


// let sub = (a) => 100-a
// let subres = sub(addres);
// console.log(subres);

// let multiply = (a,b) =>a*b
// let multiplyres = multiply(sub);
// console.log(addres);

// let divide = (a) =>a/10
// let divres = divide(10);
// console.log(divres);

//!!!!!!!!!!!!!!!!!!!!!!!! high order function
// function mathOperation(a,b,task){
//     return task(a,b)
// }
// function add(a,b){
//     return (a+b);
// }
// function sub(a,b){
//     return a-b;
// }
// function mul(a,b){
//     return a*b;
// }
// function div(a,b){
//     return a/b;
// }
// console.log(mathOperation(10,29,add));

//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!! taking number and operation from user
// let num1 = Number(prompt("Enter 1st number"));
// let num2 = Number(prompt("Enter 2nd number"));
// let op = prompt("Enter the operation name");

// function mathOperation(num1,num2,op){
//     return op(num1,num2)
// }
// function add(num1,num2){
//     return num1+num2;
// }
// function sub(num1, num2){
//     return num1-num2;
// }
// function mul(num1,num2){
//     return num1*num2;
// }
// function div(num1,num2){
//     return num1,num2;
// } 

// switch(op){
//     case "add": 
//         console.log(mathOperation(num1,num2,add));
//         break;
//     case "sub": 
//         console.log(mathOperation(num1,num2,sub));
//         break;
//     case "mul": 
//         console.log( mathOperation(num1,num2,mul));
//         break;
//     case "div": 
//         console.log(mathOperation(num1,num2,div));
//         break;
//     default: console.log("no operation is performed")
// }

//!!!!!!!!! print the square of a number than find that is palindrome or not than if it is than check it is fizzbuzz or not
// let num1 = Number(prompt("Enter a number"));
// function square(a){
//     return a*a;
// }

// function palindrome(a){
//     let rev = 0;
//     let temp = a;
//     while(a!=0){
//         let rem =a%10;
//         rev = rev*10+rem;
//         a = parseInt(a/10) 
//     }
//     if(rev == temp)
//         return true;
//     else
//         return false
// }

// function fizzbuzz(a){
//     if(a%3==0)
//         console.log("It is a fizz ");
//     else if(a%5==0 )
//         console.log("It is a buzz");
//     else if(a%3==0 && a%5==0 )
//         console.log("It is a fizzbuzz");
//     else
//         console.log("not a number");  
// }

// let isSquare = square(num1);
// let isPalindrome = palindrome(isSquare);
// if(isPalindrome)
//     fizzbuzz();
// else{
//     console.log("It is not a palindrome thats why we are not checking prime number");
    
// }


//!!!!!!!!!!!!!!!!!!!!!!!!! first calculate the square and than find the 3 numbers less and 3 numbers greater than tha square

// function square(a){
//     return a*a;
// }
// function series(a){
//     let temp = a;
//     let temp1 = temp;
//     for(let i = 1; i<=3; i++){
//         console.log(--temp);
//     }
//     for(let i = 1; i<=3; i++){
//         console.log(++temp1);
//     }
// }
// let sqr = square(2);
// console.log(series(sqr))

//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!Nested Function
// console.log("Function starts")

// function demo(a){
//     console.log("this is demo")
//     console.log(a);
    

//     function innerDemo(a) {
//         console.log("this is inner demo")
//         console.log(a);
        
//     }
//     return innerDemo;
// }
// let res = demo(10);
// res(100);

// console.log("Function ends")


//????????
// console.log("program starts");

// function grandFather(){
//     console.log("GrandFather");
//     let grandFatherGold = 60;
//     let grandFatherWeapon = "katta"

//     function father(){
//         console.log("Father");
//         let FatherGold = 30;
//         let FatherWeapon = "gun"

//         let weapons = grandFatherWeapon + FatherWeapon
//         console.log("weapons: ", weapons );
        

//         function child(){
//             console.log("Child");
//             let ChildGold = 160;
//             let ChildWeapon = "ak47"
            
//             let TotalGold = grandFatherGold+FatherGold+ChildGold
//             console.log("Totalgold: " ,TotalGold);
            
//         }
//         child();
//     }
//     father();
    
// }
// grandFather()()();


//!!!!!!!!!!!!!!!!!!!!!!!!!!Generator function
// function* demo(){
//     yield "Hii";
//     yield "Bye";
//     yield "Tye";
// }
// let x = demo()
// console.log(x.next().value);
// console.log(x.next().value);
// console.log(x.next().value);
// console.log(x.next().value);


//!!!!!!!!!!!!!!!!!!!!!! rest parameter
let a = (x,y,...args) =>{
    console.log(x);
    console.log(y);
    console.log(args);
    
    
}
a(10,20,30,40,50)



