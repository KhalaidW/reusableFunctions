let randomNumbers = [19, 75, 81, 6, 109, 12, 55]

function addNumbers(num) {
    if (!Array.isArray(num) || num.length === 0) {
        return ""; // Handle empty or invalid input
    }
    let numSum = 0;
    for (let i = 0; i < num.length; i++) {
        numSum += num[i];
    }
    return numSum;
}

let addNumSum = addNumbers(randomNumbers);
console.log(addNumSum)

function averageNumbers(num) {
    if (!Array.isArray(num) || num.length === 0) {
        return ""; // Handle empty or invalid input
    }
    let numSum = 0;
    for (let i = 0; i < num.length; i++) {
        numSum += num[i];
    }
    let averageSum = numSum / num.length
    return averageSum;
}

let avgNumSum = averageNumbers(randomNumbers);
console.log(avgNumSum)

let randomString = ["Sun", "Computer", "Fish", "Onomatopoeia", "Dark Souls", "Johnny Depp", "Lapis"]

function findLongString(string) {
    if (!Array.isArray(string) || string.length === 0) {
        return ""; // Handle empty or invalid input
    }
    let longestString = "";
    for (let i = 0; i < string.length; i++) {
        if (typeof string[i] === 'string' && string[i].length > longestString.length) {
            longestString = string[i];
        }
    }
    return longestString;

}

let longString = findLongString(randomString);
console.log(longString)