// // //Project 1: Count Vowels in a String

// // let sentance="i like codeing priyanka";
// // let vowels="aeiouAEIOU";
// // let countvowels= 0;

// // for(let i=1; i<sentance.length; i++){
// //     if (vowels.includes(sentance[i])){
// //         countvowels++  ;  
// //     }
// // }

// // console.log("i like codeing priyanka + vowels = " ,countvowels);

// // //Project 2: Reverse a String

// // let str="anurag"
// // let ulta="";
// // for (let i= str.length-1; i>=0; i--){
// //     ulta=ulta + str[i]
// // }
// // console.log("anurag ult = ", ulta);

// // //Project 4: Count Occurrence of a Character
// let str3="bananaa"
// let countA="a";
// let countAlla="";

// for(let i=0; i<str3.length; i++){
//     if(str3[i] === countA){
//         countAlla++;
//     }
// }

// console.log("count all a =",countAlla);


// //Project 7: Find Longest Word in a Sentence

// let sentance="this are my projects i made it myself no one help to build it projects "
// let check=sentance.split(" ");
// let largesentance=check[0];

// for(let i=1; i<check.length; i++){
//     if(check[i].length > largesentance.length){
//         largesentance = check[i]
//     }
// }

// console.log("largest sentance =",largesentance);



let a="javascript";
console.log(a.slice(1));//avascript

//sentence to Title Case in JavaScript.

let title="Priyanka will get job software within 10 days"
let tittleProfestional=title.split(" ");

for(let i = 0; i< tittleProfestional.length; i++){
    tittleProfestional[i]=tittleProfestional[i][0].toUpperCase() + tittleProfestional[i].slice(1);

}

let joinalltittalle=tittleProfestional.join(" ")
console.log(joinalltittalle);

