// let i;
// while(i <= 20)
// {
//     console.log(i);
//     i++;
//     i++;
// }




// let range = 0;
// while(range<=1000){
//     let rev = 0;
//     let temp = range;
//     while(temp>0){
//     let rem = temp%10;
//     rev = rev*10+rem;
//     temp = parseInt(temp/10);
//     } 
//     if(i == rev){
//     console.log(range);
//     }
//     range++;
// }



// let num = 1000;

// while(num>0){
//         if(num%3 == 0){
//             console.log("fizz: " + num);
//         }
//         else if(num%7 == 0){
//             console.log("buzz: " + num); 
//         }
//         else if(num%3 == 0 && num%7 == 0){
//             console.log("fizzBuzz: "+num);
//         }
//         // else
//         //     console.log("not a fizz number");
            
//         num--;   
//     }



// ! Armstrong
// let num = 151;
// let num1 = num;
// let count = 0;

// while(num>0){
//     count++;
//     num = parseInt(num/10);
// }
// console.log(count);

// let power = 1;
// let sum = 0;
// while(num1>0){
//     let rem = num1%10; 
//     let i=0;
//     while(i<=count){
//         power = power*rem;
//         i++
//     }
    
//     num1 = parseInt(num1/10);
//     sum = sum + power
// }
// console.log(sum);




//! armstrong up to 1000

// let n = 1;
// let num1=0;
// while(n<=1000){
//     let count =0;
//     num1 = n;
//     while(num1>0){
//     count++;
//     num1 = parseInt(num1/10);
//     }
    
//     let sum = 0;
//     let num2 = n;
//     // console.log("num1:- "+num1);
    
//     while(num2>0){
//         let rem = num2%10;
//         let power = 1; 
//         let i=0;
//         while(i<=count){
//             power = power*rem;
//             i++
//         }        
//         num2 = parseInt(num2/10);
//         sum = sum + power;
//     }
    
//      if(sum==n){
//             console.log(sum);
            
//         }
        
//     n++;
// }


//! second largest
// let number = 1234569211;
// let fmax = 0, smax = 0;
// while(number!=0){
//     let rem = number%10;
//     if(rem>fmax){
//         smax = fmax;
//         fmax = rem;
//     }
//     else if(rem<fmax && rem>smax){
//         smax= rem;
//         console.log(smax);
//     }
//     number =parseInt(number/10);
    
    
// }


// ! prime number
// let num = 3
// let isPrime = true;
// for(let i=2; i<=parseInt(num/2); i++){
//     if(num%i == 0){
//         isPrime = false;
//         break;
//     }
// }
// if(isPrime)
//     console.log("is a prime")
// else
//     console.log("is not a prime");
    


// ! till 1000
let num1 = 1;
let count1 = 0;
let count2 = 0;
let count3 =0;
while(num1<1000){
    if(num1>=1 && num1<=100) //|| num1>500 && num1<800) )
    {
        
        let num = num1
        let isPrime = true;
        for(let i=2; i<=parseInt(num/2); i++){
            if(num%i == 0){
                isPrime = false;
                break;
            }
        }
        if(isPrime){
            count1++;
            //   console.log(num1)
        }   
    }
    else if(num1>=300 && num1<=500)
    {
        let num = num1
        let isPrime = true;
        for(let i=2; i<=parseInt(num/2); i++){
            if(num%i == 0){
                isPrime = false;
                break;
            }
        }
        if(isPrime){
            count2++;
            // console.log(num1)
        }   
    }
    else if(num1>=800 && num1<=1000)
    {
        let num = num1
        let isPrime = true;
        for(let i=2; i<=parseInt(num/2); i++){
            if(num%i == 0){
                isPrime = false;
                break;
            }
        }
        if(isPrime){
            count3++;
            // console.log(num1)
        }   
    }
    num1++;
    }
console.log(count1);
console.log(count2);
console.log(count3)

