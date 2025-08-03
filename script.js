// // // // for(let i=1; i<=6; i++){
// // // //     console.log("i = " ,i);
    
// // // // }

// // // let sum =0;
// // // let n=5;
// // // for(let i=1; i<=n; i++){
// // //     sum=sum+i;
// // // }

// // // console.log("all sum 1+5=",sum);

// // // What is a Loop?
// // // A loop is used when we want to repeat a block of code multiple times automatically without writing it again and again.

// // // Example:

// // // If you want to print Hello 5 times, instead of writing 5 console.log lines, we can use a loop.


// // Types of Loops in JavaScript
// // for loop

// // while loop

// // do...while loop

// // for...of loop (for arrays)

// // for...in loop (for objects)




// //for loop
// for (let i=1; i<=5; i++){
//     console.log("i = ",i);
    
// }

// //while loop

// let i=1;
// while(i<=5){
//     console.log("while loop i =", i);
//     i++;
// }

// // do while loop

// let j=1;
// do{
//     console.log("do while loop",j);
//     j++
    
// }while(j<=5);

// //for of loop// its is used for string array

// let name= "priyanka";
// for(let i of name){
//     console.log("i",i);
    
// }

// //for in loop//it is used for kry value pairs object ke liye

// //Project 1: Sum of First 10 Numbers
// let sum=0
// for (let i=1; i<=10; i++){
//    sum=sum+i;
// }
// console.log("1 to 10 =",sum);

// //Project 2: Multiplication Table of 5

// let table=2;
// for (let i=1; i<=10; i++){
//  console.log(`${table} * ${i} = ${table * i}`);
// }


// //Project 3: Print All Even Numbers from 1 to 20

let even=20;
for(let i=1; i<=even; i++){
    if(i%2 === 0){
        console.log("that is even number 20",i);
        
    }
}
//Project 4: Reverse Countdown from 10 to 1

for(let i=5; i>=1; i--){
    console.log(i);
    
}

//Factorial of a Number

let num=5;
let fectorialall=0;

for(let i=1; i<=num; i++){
    fectorialall=fectorialall + i;
}
console.log("fectorial number 1 to 5 = ",fectorialall);


//Project 8: Reverse a String


let favname="vivek";
let reversefavname="";

for(let i=favname.length-1; i>=0; i--){
    reversefavname=reversefavname +  favname[i];
}
console.log(reversefavname);


let last="sharma";
let ult="";

for (let i=last.length-1; i>=0; i--){
    ult=ult +last[i]
}

console.log(ult);

// find the largest number



let arr=[1,22,3,8,98]
let largest=arr[0];

for(let i=1; i<=arr.length; i++){
    if(arr[i] >largest){
        largest=arr[i]
    }

}
console.log("largest number",largest);



let str=[9,12,25]
let strlargest=str[0];

for(let i=1; i<=str.length; i++){
    if(str[i]>strlargest){
        strlargest=str[i]
    }
}
console.log("largest word",strlargest);

