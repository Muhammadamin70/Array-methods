// Array methods
const cars = ['Toyota', 'Honda', 'Ford', 'Chevrolet', 'BMW'];

// 1- length
console.log( cars.length);

// 2- push
cars.push('Toyota');

// 3- pop
cars.pop();
// 4- unshift
cars.unshift('BMW');
// 5- shift
cars.shift();

// 6 - sort
cars.sort();
console.log(cars);

// 7 - sonlarni sartirovka qilish
const numbers = [11, 2, 9, 1, 5, 6];
numbers.sort(compare);
function compare(a, b) {
    return a - b;
}



// // 8- map
// const check = numbers.map((item, index, array) => {
//     return item * item;
// });

// console.log(check);

// juft sonlar
// const check = numbers.map((item, index, array) => {
//     return item % 2 === 0 ? item : null;
// });

const check = numbers.map((item, index, array) => {
    return item %  2 === 1 ? item : null; 
    
});
console.log(check);
