// wap to create a html file with basic hello world text.

// const fs = require("fs");
// import fs from "fs";

const path = require("path");

const filename = path.basename(__filename);
const dirname = path.dirname(__filename);

console.log(filename);
console.log(dirname);

const filepath = path.join(__dirname, filename);

console.log(filepath);

// window - folder\folder2\file
// mac - folder/folder2/file

// custom
// core
