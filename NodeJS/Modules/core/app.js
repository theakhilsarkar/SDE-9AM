// // wap to create a html file with basic hello world text.

// // const fs = require("fs");
// // import fs from "fs";

// const path = require("path");

// const filename = path.basename(__filename);
// const dirname = path.dirname(__filename);

// console.log(filename);
// console.log(dirname);

// const filepath = path.join(__dirname, filename);

// console.log(filepath);

// // window - folder\folder2\file
// // mac - folder/folder2/file

// // custom
// // core

// // full stack = technology set
// // MERN - mongodb = database express = backend dev react = frontend node = server
// // MEAN - Angular JS.

const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/plain" }); // response type set
  res.end("HTTP Server api called - app.js !");
});

server.listen(3000, () => {
  console.log("server started successfully !");
});
