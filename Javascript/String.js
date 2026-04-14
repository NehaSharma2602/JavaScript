// let userName = prompt("Enter user name")
// console.log(`how are you, ${userName}`);


// let str = "Hii How are you"
// console.log(str.length);

// let str1 = "are you okay"
// console.log(str1.toLowerCase());
// console.log(str1.length);

// let str2 = "WHY ARE YOU UPSET"
// console.log(str2.toUpperCase());
// console.log(str2.length);


// let str3 = "     Hii     "
// console.log(str3.trimStart());
// console.log(str3.length);
// console.log(str3.trimEnd())
// console.log(str3.length);


// let str4 = "     Hello    "
// console.log(str4.trim());
// console.log(str4.length);



// let str = "bye bye"
// console.log(str.replace("bye","hii"));

// console.log(str.replaceAll("bye","hii"));

// console.log(str.substring(1,3));

// let str = "I love javascript"
// console.log(str.slice(-3,-1))


// !!!!!!!!!!!!!!!!!!!!!!!!password generator



let uName = prompt("Your firstName");
let trimName = uName.trim();
let passName = trimName.substring(trimName.lastIndexOf(" ")+1)
let uContact = prompt("Your Contact Number")
let Dob = prompt("Your DateOfBirth: in format of MM/YYYY")

let a = parseInt(uContact.substring(6,10));
let rev = 0;
let rem = 0;
function reverse(a){
while(a>0){
    rem = a%10;
    rev = rev*10+rem;
    a = parseInt(a/10);
        
    }
    return rev;
}
let r = reverse(a)

let d = Dob.substring(3,7)

let pass = `${passName}@${r}#${d}`;
console.log("Your Password : ",pass)


//!!!!!!!!!!!!!!!!!!!!!!
// ? split(), indexof(), lastindexof(), concat(), at(),charat()

// let str = "I like javascripta"
// console.log(str.split(" "));
// console.log(str.indexOf("a"));
// console.log(str.lastIndexOf("a"));
// console.log(str.concat(" But I love Java"));
// console.log(str.charAt(7));
// console.log(str.at(3));










