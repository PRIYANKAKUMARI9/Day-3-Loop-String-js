//for in loop--> for in loop is used in object (object key value thats why use for in loop and access)

//Project 1 (for...in): Print Keys of an Object

let obj={name:"priyanka",age:23,course:"js"}

for(let key in obj){
    console.log(key);
    
}

//Project 1 (for...in): Print Keys and value of an Object

let obj2={name:"priyanka",age:23,courese:"js"}

for(let i in obj2){
    console.log(`${i} = ${obj2[i]}`);//obj2[i] → Access value using key name dynamically.
    
}

//Project 3 (for...in): Count Properties in an Object


let obj3={a:"apple",b:"banana",c:"cat",d:"dog"}
let count=0;

for(let i in obj3){
    count++
}

console.log("total properties are =",count);

