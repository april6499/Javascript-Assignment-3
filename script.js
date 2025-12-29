// //Q1.
// let str = "AbaDd";
// let countA = 0;
// let countD = 0;
// for (i = 0; i <= str.length; i++) {
//     if (str[i] == "A") {
//         countA++;
//     }
//     else if (str[i] == "D") {
//         countD++;
//     }

// }
// console.log(countA, countD);

// //Q2.
// let str1 = "prepbytes";
// let counte = 0;
// let countp = 0;
// for (let i = 0; i <= str1.length; i++) {
//     if (str1[i] === "e") {
//         console.log(str1[i])
//         counte++;
//     }
//     else if (str1[i] === "p") {
//         countp++;
//         console.log(str1[i])

//     }

// }
// console.log("e" + counte + "p" + countp);

// //Q3.
// let string;
// function count_vowel(string) {
//     let count = 0;

//     for (i = 0; i <= string.length; i++) {
//         if (string[i] == "a" ||
//             string[i] == "e" ||
//             string[i] == "i" ||
//             string[i] == "o" ||
//             string[i] == "u") {
//             count++;
//         }
//     }
//     console.log( count);

// }
// count_vowel("prepbytes");

//Question 4

// let str1 = "Prep";
// let str2 = "bytes";

// let result = str1.concat(str2);
// console.log(result);


// Question 5
// let str = "Sheetal";
// let count = 0;

// for (let i = 0; i < str.length; i++) {

//     count++
    
    
// }

// console.log(`The length of the string is ${count}`);


// let str = "Sheetal";
// let count = 0;

// while (str[count] !== undefined) {
//     count++;
// }

// console.log(`The length of the string is ${count}`);




// Question 6

// let str = "ADDADDDDDDA";
// let str = "AADD"
// let countA = 0;
// let countD = 0;

// for (let i = 0; i< str.length; i++) {

//     if (str[i] === "A") {

//         countA++
        
//     }
//     else{
//         countD++
//     }
// }

// if(countA > countD){
//     console.log(`Anish is winner`);
    

// }
// else if(countD > countA){
//     console.log(`Danish is the winner`);
    
// }
// else{
//     console.log(`Draw Match`);
    
// }



// Question 7

// let str1 = "Sheetal";
// let str2 = "Sajwan"

// let result = str1.concat(str2);

// console.log(result);



// Question 8
// let str = "racecar";
// let isPalindrome = true;
// for (let i = 0; i < str.length / 2; i++) {
    
//     if(str[i] !== str[str.length - 1 - i]){

//         isPalindrome = false;
//         break;

//     }
    
// }

// if (isPalindrome) {

//     console.log(`Its a Palindrome`);
    
    
// }
// else{
//     console.log(`Its not palindrome`);
    
// }



// Question 9
// let str = "Sheetal Sajwan";

// let reverseString = "";

// for (let i = str.length - 1; i >= 0 ;i--) {

//     reverseString = reverseString + str[i];
    
    
// }

// console.log(reverseString);

//Question 10

// let str1 = "Sheetal";
// let str2 = "kumari";

// if (str1.toLowerCase() === str2.toLowerCase()) {

//     console.log(`Strings are same`);
    
    
// }
// else{
//     console.log(`They ar not Same`);
    
// }


//Question 11
// let str = "hi ,Everyone have you ever been to goa";

// let result = str.replaceAll("have" , "had")
// console.log(result);


//Question 12
//let str="hello world"
// let result = str.split(" ")
// console.log(result);


//Question 13
// let str = "sheetal";

// let lowerCaseVowles = "aeiou";
// let upperCaseVowles = "AEIOU";
// let vowlesCount = 0;
// let cosonantCount = 0;

// for (let i = 0; i < str.length; i++) {
    
//     if(lowerCaseVowles.includes(str[i]) || upperCaseVowles.includes(str[i])){

//         vowlesCount++
        
//     }
//     else{
//         cosonantCount++;
//     }
    
// }


// console.log(`Vowles count ${vowlesCount} & Consonant Count ${cosonantCount}`);
