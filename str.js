//template literals is also string but it is use in backticks (``)
//string is a secuence of charecter that is used in single quets'', double "", backticks ``
//string is immutable we cant change origanal character//we have make new string than change


//string have many properties


// 1.lenght properties
let fname="priyanka";
console.log("priynka lenght=",fname.length);//8

// 2. toUpperCase() and toLowerCase() properties
let lname="sharma";
console.log(lname.toUpperCase());
console.log(lname.toLowerCase());

//3. trim() is used to remove space white starting point and ending point

let name ="    priyanka    "
let nme2="     vivek     "
console.log(name);
console.log(nme2.trim());

//4. slice() --> (start to end) like priyanka but i want only char priya 

let str1="priyanka";
console.log(str1.slice(0,5));


//5. replace(old ,new)

let str2="you love code"
console.log("yes",str2.replace("you","i"));

//include()  that properties is checcked ex:- priyanka me p hai ki nhi check kar ke true false dete hai

let str3="priyanka"
console.log("priyanka",str3.includes("ka"));//tru

//split() -- convert string to array

let str4="priyanka ,ji ,vivek ji,"

console.log(str4.split());

//repeat()

let str5="vivek ji"
console.log(str5.repeat(10));

//Project 9: Remove Duplicate Characters

let str8="priyanka sharma"
let dublicat="";

for(let i=0; i<str8.length; i++){
    if(!dublicat.includes(str8[i])){
        dublicat= dublicat +str8[i]

    }
}

console.log("without dublicate = " ,dublicat);









