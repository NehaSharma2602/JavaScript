// let myDiv = document.getElementById("div1")

// let myelement = document.getElementsByClassName("cls")
// console.log(myelement)

// let element = document.getElementsByTagName("div")
// console.log(element);
// for(let i = 0; i<element.length; i++){
//     console.log(element[i]);
// }

// let myelement = document.getElementsByName("aa")
// console.log(myelement);
// for(let i = 0; i<myelement.length; i++){
//     console.log(myelement[i]);
// }

// let ele = document.querySelector("#div")



let body = document.body;

// let mydiv = document.createElement("div")
// body.append("this is a text")
// body.append(mydiv)
// body.appendChild(mydiv)


// ! updation
// body.textContent = "<h1>this is textcontent</h1>"
// body.innerText += "<h1>this is innertext</h1>"
// body.innerHTML += "<h1>this is innerhtml</h1>"


// ! timmer
// let time = 0;
// setInterval(()=>{
//     time++;
//     let minutes = parseInt(time/60)%60;
//     let seconds = time%60;
//     let hours = parseInt(time/3600)

//     body.innerHTML = `Hours : <span id="h">${hours} </span>Minutes : <span id="m"> ${minutes} </span>Seconds : <span id="s">${seconds}</span>`

//     let myh = document.getElementById("h")
//     myh.style.color = "green"

//     let mym = document.getElementById("m")
//     mym.style.color = "yellow"

//     let mys = document.getElementById("s")
//     mys.style.color = "red"
// },1000)

// !timmer with different color
// let time = 5;
// let colors = ["red","blue","orange","green","yellow"]
// let mytimer = setInterval(()=>{
//     body.innerHTML = `<h1 id="h1">${time}</h1>`
//     if(time == 0){
//         clearInterval(mytimer)
//     }


//     let mytimmer = document.getElementById("h1")
//     mytimmer.style.color= colors[time]
//     time--;
// },1000)





// let captcha = "ABCDEGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890!@#$%^&*"
// let mycaptcha = ""
// for(let i = 0; i<=6; i++){
//     mycaptcha += captcha[Math.trunc(Math.random)]
// }



// ! crud operation on attributes
// let myel = document.createElement("div");
// myel.innerHTML = "created in js file"

// body.append(myel)

// myel.setAttribute("name","mydiv")
// myel.setAttribute("id", "demo")
// myel.setAttribute("class","cls")

// let mypara = document.getElementById("mypara")
// console.log(mypara.getAttribute("id"));
// console.log(myel.getAttribute("class"));

// myel.setAttribute("id", "hii")
// myel.removeAttribute("class")

// ! crud on css
// let myel = document.createElement("div")
// myel.innerHTML = "this is in js"

// body.append(myel)

// //? adding style
// myel.style.setProperty("color", "red") 

// myel.style.backgroundColor = "blue"

// myel.style.cssText = "border: solid red; border-radius: 50%"

//!card using css
// let sec = document.createElement("section")
// body.append(sec)
// sec.setAttribute("id", "section1")
// sec.style.cssText = "height: 150px; width: 100px; border: solid"


// let div1 = document.createElement("div")
// sec.append(div1)
// let img1 = document.createElement("img")
// div1.append(img1)
// img1.setAttribute("src","./marriage.jpg")
// img1.style.cssText = "height: 50px; width: 100px;"

// let div2 =document.createElement("div")
// sec.append(div2)
// div2.append("Welcome")
// div2.style.cssText = "background-color: red; color: white; text-align: center"

// let div3 =document.createElement("div")
// sec.append(div3)
// div3.append("Best of luck to your new spouse. They don’t know what they’re getting into. Thankfully, they love you unconditionally!" )
// div3.style.cssText = "background-color: pink; color: blue; font-size: 7px; margin-top: 5px; text-align: center"

// ! another 10 cards
let users = [
    {
        id: 1,
        uname: "abc",
        age:16,
    },
    {
        id: 2,
        uname: "def",
        age:26, 
    },
    {
        id: 3,
        uname: "ghi",
        age:36, 
    },
    {
        id: 4,
        uname: "jkl",
        age:46, 
    },
    {
        id: 5,
        uname: "mno",
        age:15, 
    },
    {
        id: 6,
        uname: "pqr",
        age:25, 
    },
    {
        id: 7,
        uname: "stu",
        age:35, 
    },
    {
        id: 8,
        uname: "vwx",
        age:45, 
    },
    {
        id: 9,
        uname: "yza",
        age:18, 
    },
    {
        id: 10,
        uname: "bcd",
        age:28, 
    },
]
body.style.cssText = "display: flex; flex-wrap: wrap; justify-content: center; gap: 50px"

for(let i = 0; i<users.length; i++){
let card = document.createElement("div")
card.style.cssText = "border:2px solid red; height: 300px; width: 250px; border-radius: 10% display:flex; padding: 10px;flex-direction:column;justify-content: space-evenly; background-color: lightblue"
body.append(card)

card.innerHTML=`<span>Id: ${users[i].id}</span>`
card.innerHTML+=`<span>Name: ${users[i].uname}</span>`
card.innerHTML+=`<span>Age: ${users[i].age}</span>`


// let id = users[i].id;
// let uname = users[i].uname;
// let age = users[i].age;

// let id1 = document.createElement("h3")
// let uname1 = document.createElement("h3")
// let age1 = document.createElement("h3")

// id1.innerHTML = "<p>id: </p>"+id;
// uname1.innerHTML = "<p>uname: </p>"+uname;
// age1.innerHTML = "<p>age: </p>"+age;


// card.append(id1)
// card.append(uname1)
// card.append(age1)


}



