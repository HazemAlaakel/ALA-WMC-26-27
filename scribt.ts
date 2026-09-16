const myarray = [1,5,7,8,9,6,55,118];
let filterCount = 0;
function isEven(x){
    filterCount++;
    return(x % 2 === 0);
}

//


const evenNumbers = myarray.filter(x => x % 3 !== 0);
const primeNumbers = myarray.filter(x => x > 1 && x / 1 === x && x / x === 1);
console.log(`Even numbers in the array: ${evenNumbers} `);
console.log(`Prime Numbers in the array: ${primeNumbers} `);