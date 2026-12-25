// function = module
// function using arrow

// sum is a module which is used to perform addition between two numbers.
// const sum = (a, b) => {
//   console.log("a + b = " + (a + b));
// };

// div is a module which is used to perform division between two numbers
// const div = (a, b) => {
//   console.log("a / b = " + a / b);
// };

// cube is a module which is used to perform cube of a number.
// const cube = (a) => {
//   console.log("cube of a is " + a * a * a);
// };

// we can call directly module to execute in same file.
// we can share module from one file to another file to use it accross multiple files.

// module.exports = sum;

// math file module

// function () -> call, without use as refference/variable

const sum = (a, b, c) => {
  console.log(a + b + c);
};
const pi = 3.14;

const areaOfCircle = (r) => {
  console.log("area of circle - " + pi * r * r);
};

module.exports = {
  sum,
  pi,
  areaOfCircle,
};

// custome module for math.js

// sum,div,mult,sub,cube,areaof circle,trianle,square,rectangle
// call in app.js
// use
// common.js

// JS - array & object function revision

// 24/12/2026 - sadhana
// array
// object
// programs practice
