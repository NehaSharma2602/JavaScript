
// greet();

// function greet(name1){
//     console.log("Hello! How are you " + name1);
    
// }
// console.log(greet);

// greet("Pooja")
// greet("Sonam")


// function add(a,b){
//     console.log(a+b);
// }

// add(10,20)
// add(30,40)
// add(50,60)



//! if we define a function with function keyword then it has an array i.e. array like objects which stores all the parameters

function add(a,b,c,d){
    console.log(arguments);
    
    console.log(a,b,c,d);
    
}

add(10,"40") //50
add(40)     //nan
add(10,20,30) // takes 2 parameters only


//! 1. Named func 2.Anonymous 3. first-class 4.functional expression
//! 5.IIFE 6.Arrow 7.Callback 8.HigherOrder 9.Nested 10. Genrator

//? 1.Named func: a function which is having name or identifier
function namefunc(){
    console.log("namedfunction");
    
}
namefunc();

//? 2.Anonymous func: without name so we have to store the function
function () {
    console.log("anonymous");
}

//? 3.first-class func: when a function is passed to a variable 
let a = function (){
    console.log("firstclass function")
}


//? 4.functional expression: combination of first-class func
let b = function (){
    console.log("firstclass function")
}