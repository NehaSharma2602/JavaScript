// !!!!! Object creation
// ? here, we use key:value where key is properties name and value is properity vaue
// let obj = {
//     Uname : "Pooja",
//     age: 25,
//     isMarried: true,
//     Childern: 2
// }


// ? for read 
// console.log(obj.Childern);
// console.log(obj["Childern"]);

// ? for update
// obj.Childern = 5;
// console.log(obj.Childern);

// obj["Childern"] = 10;
// console.log(obj["Childern"]);

// ? for delete
// delete obj.Childern;
// console.log(obj);


// let person = {
//     username : "XYZ",
//     age : 12,
//     gender : "male",
//     isMarried : false,
//     skills : ["java", "css", "html"],
//     address : {
//         city : "this is a city",
//         state : "this is state",
//         country : "this is a country",
//         completeAddress : {
//             completeAddress : "this is complete address",
//         },
//     },
//     greet : () => console.log("hii this is a greet function")
// }

// console.log(person.skills.map((el) => console.log(el)));
// console.log(person.address.country);
// ? object methods
// console.log(Object.keys(person));
// console.log(Object.values(person));
// console.log(Object.entries(person));



// ? iteration through object
// let person ={
//     username : "XYZ",
//     age : 12,
//     gender : "male",
//     isMarried : false,
// }


// ? to get all the keys without loop
// let allKeys = Object.keys(person);
// console.log(allKeys);

// allKeys.map((el) => console.log(person[el]))


// ?to get all the entries 
// let allEntries  = Object.entries(person)
// console.log(
//     allEntries.map((el)=> {
//         console.log(`key = ${el[0]} : value = ${el[1]}`)
//     })
// );


// ? by spread operation we do shallow copy
// let ob1 = {
//     username : "XYZ",
//     age : 12,
//     gender : "male",
//     isMarried : false,
//     address : {
//         city : "this is a city",
//         state : "this is state",
//     },
// }
// let ob2 = {...ob1}
// console.log(ob2);

// ob2.age = 100;
// ob2.address.city = "mycity";
// console.log(ob1);
// console.log(ob2);


// ? deep copying








// ? seal and freeze
// let person = {
//     uname: "Sonam",
//     age: 22,
//     isMarried: true,
// }

// Object.seal(person);
// person.age=200;
// person.isMarried= true;
// person.children = 5;


// console.log(Object.isFrozen(person));


// !!!!!!!!!!!! rules of key
// let person = {
//     "u name12" : 10,
// }

// !!!!!!!!!!!!!!!!!!!!!!converting object to array
// let person = {
//     username : "Sonam",
// }

// let arr = [...obj]
// console.log(arr);

// !!!!!!!!!!!!!!!!!!!!!!converting array to object
// let arr1 = [10,20,30,40,50];
// let obj = {...arr1}
// console.log(obj); // we can not iterate an object

// !!!!!!!!!!!!!!!!!!!!!!!!!!! borrowing function using this AND CALL()
// let uname = "Sonam";

// let person1 = {
//     uname : "Pooja",
//     age: 34,
//     greetfun : function (areYouComing, ispetrol)
//     {
//     console.log(`hii how are you ${this.uname} ${areYouComing} ${ispetrol}`);
    
// }
// }
// let person2 = {
//     uname : "sonam",
//     age: 34
// }
// let person3 = {
//     uname : "neha",
//     age: 34
// }
// person1.greetfun.call(person3, " yes ", "khud dla le")


// !!!!!!!!!!!!!!!!!!!!!!!!!!! by apply() we can also borrow

// person1.greetfun.apply(person2,["no", "yes it is there"])

// !!!!!!!!!!!!!!!!!!!!!!!!!!!! by bind() 
// let bindresult = person1.greetfun.bind(person2)
// bindresult("no", "bfsjdhfdugbfu")

// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// let input = prompt("Do you want to add user\n 1 \n 2")
// let arr = [];
// let count = 0;
// while(input == 1){
//     count++;
//     let username = prompt("Enter the name: ")
//     let age = prompt("Enter the age")
//     let obj = {
//         id: count,
//         uname: username,
//         uage: age,
//     }
//     arr.push(obj);

// }

// console.log(arr);

// function person(uname, uage){
//     this.uname = uname;
//     this.uage = uage;
//     console.log(`hii how are you ${uname}`);
    
// }

// let person1 = new person("pooja", 200)
// let person2 = new person("sonam", 2000)
// let person3 = new person("neha", 20)

// console.log(person1);


// !!!!!!!!!!!!!!!!!! class and constructor keyword
class Person{
    constructor(user,age){
        (this.user = user),(this.age = age);

        console.log("this is constructor");  
    }
    demo(){
        console.log("this is a function inside the class and without the key");
        
    }
}

let Person1 = new Person("hii", "hello");
console.log(Person1.demo());









