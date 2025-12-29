//Q1.
let str = "AbaDd";
let countA = 0;
let countD = 0;
for (i = 0; i <= str.length; i++) {
    if (str[i] == "A") {
        countA++;
    }
    else if (str[i] == "D") {
        countD++;
    }

}
console.log(countA, countD);

//Q2.
let str1 = "prepbytes";
let counte = 0;
let countp = 0;
for (let i = 0; i <= str1.length; i++) {
    if (str1[i] === "e") {
        console.log(str1[i])
        counte++;
    }
    else if (str1[i] === "p") {
        countp++;
        console.log(str1[i])

    }

}
console.log("e" + counte + "p" + countp);

//Q3.
let string;
function count_vowel(string) {
    let count = 0;

    for (i = 0; i <= string.length; i++) {
        if (string[i] == "a" ||
            string[i] == "e" ||
            string[i] == "i" ||
            string[i] == "o" ||
            string[i] == "u") {
            count++;
        }
    }
    console.log( count);

}
count_vowel("prepbytes");

