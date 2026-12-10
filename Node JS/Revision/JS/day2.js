// Write a function that takes an array and returns only even numbers in a new array.

const arr = [10, 15, 20, 35, 45]; // yes

const evenNumbers = (arr) => {
  const nums = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 == 0) {
      nums.push(arr[i]);
    }
  }
  return nums;
};

console.log("even number is = " + evenNumbers(arr));
