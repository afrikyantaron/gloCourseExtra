let num = 266219;
let numArr = String(num).split('');
let sum = numArr[0] * numArr[1] * numArr[2] * numArr[3] * numArr[4] * numArr[5];
let result = sum ** 3;
let resultSlice = String(result).slice(0, 2);

console.log(resultSlice);