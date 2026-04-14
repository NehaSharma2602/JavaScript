// let userInput = prompt("enter a carname separated by , : ")
// let newArrayInput = userInput.split(",");
// console.log(newArrayInput);

// let filteredArray = [];

// for(let i = 0; i<newArrayInput.length; i++){
//     if(!filteredArray.includes(newArrayInput[i])){
//         filteredArray.push(newArrayInput[i]);
//     }
// }
// console.log(newArrayInput);
// console.log(filteredArray);


// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// let arr = [1,2,[3,4,[5,6,[7,8,[9,10]]]]];
// console.log(arr.flat(Infinity));

// let ar1 = [1,2,3,4,5,6,7,8,9,10]
// console.log(ar1.slice(7))
// console.log(ar1);


// let ar2 = [10,20,30,40,50,60,70,80,90,100]
// console.log(ar2.splice(2,4));
// console.log(ar2);
// ar2.splice(1,0,"hii")
// console.log(ar2);

//!!!!!!!!!!!!!!!!!!!!!!!
// let arr = [10,20,30,40,50,60,70,80,90,100]
// let arr1
// let sum = 0;
// for(let i = 0; i<arr.length; i++){
//     arr1 = arr[i]+ i;
//     // console.log(arr1);
    
//     if(arr1 % 2 == 0){
//         sum = sum+arr1;
//     }
// }
// console.log(sum)

//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!1
// let arr = [10,20,30,40,50,60,70,80,90,100]
// let firstSum = arr[0]+arr[1]+arr[2]
// console.log(firstSum)

// let lastSum = arr[arr.length-1]+arr[arr.length-2]+arr[arr.length-3]
// console.log(lastSum)
// let middleSum 
// if(arr.length % 2 == 0){
//     middleSum = arr[arr.length/2]+arr[arr.length / 2 - 1 ]  
// }
// else{
//     let middleIndex = parseInt(arr.length/2)
//     middleSum =  arr[middleIndex]+arr[middleIndex - 1]+arr[middleIndex + 1]
// }

// !!!!!!!!!!!!!     Reduce()     !!!!!!!!!!!!!!!!
// let arr = [10,20,30,40,50]
// let a =arr.reduce((P1, P2, P3) =>{
//     console.log(P3);
    
//     return P1+P2;
// },20)
// console.log(a);


// ?second example for maximum
// let arr = [10,20,30,1000,40,50]
// let res = arr.reduce((col, pointer) => {
//     return pointer > col? pointer : col;
// });
// console.log(res);





// !!!!!!!!!!!!!     Filter :  duplicate values and return type is array    !!!!!!!!!!!!!!!!
// let arr = [10,20,20,30,40,50,10]
// let a = arr.filter((e1,ind)=>{
//     return arr.indexOf(e1)==ind;
// })


// !!!!!!!!!!!!!!!     Find      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// let arr = [10,20,20,30,40,50,10]
// let resFind = arr.find((e1,ind)=>{
//     return e1 == 50;
// })

// !!!!!!!!!!!!!!!     reverse      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// let arr = [10,20,30,40,50]
// console.log(arr.reverse())

// !!!!!!!!!!!!!!!     sort: by one digit only     !!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// let arr = [10,20,60,30,80,40,50]
// console.log(arr.sort());

// // ? for whole number
// // ? for ascending
// console.log(
//     arr.sort((a,b)=>{
//         return a-b;
//     })
// )
// // ? for decending
// console.log(
//     arr.sort((a,b)=>{
//         return b-a;
//     })
// )



// !!!!!!!!!!!!! Question !!!!!!!!!!!!
let arr = ["ab", "baa", "cab", "aab"]
let a = arr.toString();
console.log(a);
// console.log(a.split(","));
















