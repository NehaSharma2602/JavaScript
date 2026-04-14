function clickfunction(){
    alert("click function ")
}

// let e1 = document.getElementById("mydiv")
// function handlecolorchange(){
//     e1.style.backgroundColor= "red"
// }

// let e2 = document.getElementById("mydiv1")
// e2.addEventListener("click", ()=>{
//     e2.style.backgroundColor = "blue"
// })

// let colors = ["red","blue","black","hotpink","yellow",,"orange","skyblue", "voilet", ]
// e2.addEventListener("click", ()=>{
//     e2.style.backgroundColor = colors[Math.trunc(Math.random()*colors.length)]
// })

function randomColorGenerator(){
    let red = Math.trunc(Math.random()*255)
    let green = Math.trunc(Math.random()*255)
    let blue = Math.trunc(Math.random()*255)

    return `rgb(${red},${green},${blue})`
}

// let e2 = document.getElementById("mydiv1")

// e2.addEventListener("click",()=>{
//     e2.style.backgroundColor=randomColorGenerator()
// })



// ? cards with different color
let body = document.body
let e1 = document.createElement("section");
body.append(e1)
body.style.cssText = "height: 900px; display:flex; justify-content: center; align-items: center;"
e1.style.cssText = "height: 850px; width: 900px; display: flex; flex-wrap: wrap; gap: 5px; border-radius: 7px "

for(let i = 0; i<64; i++)
{
    let box = document.createElement("div")
    box.style.cssText = "height: 100px; width: 100px; border: solid yellow"
    e1.appendChild(box)
    box.style.backgroundColor = randomColorGenerator();

    box.addEventListener("click", ()=>{
        box.style.backgroundColor = randomColorGenerator();
    })
}






