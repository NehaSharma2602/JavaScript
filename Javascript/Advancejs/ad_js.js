let arr = [1,2,3,4,5,6,7]

let [a,b,c,d,e,f, ,g, ,h=9000] = arr;

console.log(a,b,c,d,e,f,g,h);



let obj = {
    name: "XYZ",
    age:45,
    isMarried: false,
    address : {
        city: "mycity",
        street: "street123"
    },
    skills: {
        frontend:{
            skills: ["html","css"]
        },
        backend: {
            skills: ["sql"]
        }
    }
}

let {name, address:{street}, skills:{backend:{skills}}} = obj;
let [z] = skills;
console.log(name, street,z)