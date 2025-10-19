
// array.at()
// const array = [5, 12, 8, 130, 44];

// let index = 2;



// console.log(array.at(index))
// console.log(array.at(-1))




// array.concat()
// const array1 = ["a", "b", "c"];
// const array2 = ["d", "e", "f"];


// const array3 = array1.concat(array2)
// // console.log(array3)

// const num1 = [1, 2, 3];
// const num2 = [4, 5, 6];
// const num3 = [7, 8, 9];


// const numbers = num1.concat(num2,num3)
//console.log(numbers)





// array.entries()

// const array = ["a", "b", "c"];
// const arrayEntries = array.entries();

// console.log(arrayEntries)

// for(const element of arrayEntries){
//     console.log(element)
// }


// array.every()
// const array = [1, 30, 39, 29, 10, 13];
// console.log(array.every(item=>item<40))


// array.some()
// const array = [1, 30, 39, 29, 10, 13,50];
// console.log(array.some(item=>item<40))

// array.fill()

// const array = [1, 2, 3, 4];

//console.log(array.fill(4))
//console.log(array.fill(0,1))
// console.log(array.fill(0,1,2))

// fill(value)
// fill(value, start)
// fill(value, start, end)



// array.findIndex() // return the first elememt that satisfied the condition

// const array = [5, 12, 8, 130, 44];
// console.log(array.findIndex(item=>item>10))


// array.findLast() // return the first elememt that satisfied the condition

// const array = [5, 12, 8, 130, 44];

// console.log(array.findLast(item=>item<10))


// array.findLastIndex() // return the first elememt that satisfied the condition

// const array = [5, 12, 8, 130, 44];

// console.log(array.findLastIndex(item=>item<10))


// array.flatMap()

const arr = [1, 2, 3, 4];

console.log(arr.flatMap((x) => [x, x * 2]))