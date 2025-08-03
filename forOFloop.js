//for of is use in string and array

//Project 1 (for...of): Print Values of an Array

let arr=["vivek","priyanka","anurag"]

for(let i of arr){
    console.log(i);
    
}

// poject 2 for of  print deepmala char

let name ="deepmla";
for(let i of name){
    console.log(i);
}

//Project 5 (for...of): Count Vowels in a String

let nam ="vivek";
let vowel="aeiouAEIOU";
let count=""

for(let i of nam){
    if(vowel.includes(i)){
        count++
    }

}
console.log("total vowel in vevek =" ,count);


let fname="priyanka kumari sharma"
let checkA="aApP"
let countAP=""

for(let i of fname){
    if(checkA.includes(i)){
        countAP ++
    }
}

console.log("how many A and P =",countAP);

//Project 6 (for...of): Sum of Array Elements

let  arr3=[10,20,10,20];
let arrcount=0;

for(let i of arr3){
    arrcount= arrcount +i;
}
console.log("total array=",arrcount);
