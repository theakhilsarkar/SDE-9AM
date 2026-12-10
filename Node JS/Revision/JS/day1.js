// JS - programming

// client side = frontend
// server side = backend

// JS - browser
// Node JS - system

// array & objects
// array and objects methods

const arr = [1, 2, 3, 4, 5];

arr.map((e, i) => {
  console.log(e);
});

const obj = { name: "suraj", std: 9 };
console.log(obj.std); // 9

// array of object

const students = [
  { name: "suraj", std: 9 },
  { name: "raj", std: 10 },
];
console.log(students[1].name); // raj
console.log(students[0].std); // 9

// functions - user define - reuseable block of code and calling control.
// method - pre define

function name(a, b) {}
const name2 = (a, b) => {
  return a + b;
};
const name3 = (a, b) => a + b; // single line code and return

const name4 = () => {
  return () => {
    console.log("hello !");
  };
};

const store = name4();
store(); // hello !

const name5 = (a) => {
  a();
};
const b = () => {
  console.log("hello");
};
name5(b);

// import export
// function = module

// module export - common JS
// moden export - module

// API - application programming interface
// bridge between client and server

// api calling - fetch("url") -> res(promise) -> res.json() -> data


// [1,2,3,4]
// [4,3,2,1]

// [1,2,2,1]
// [1,2,2,1]