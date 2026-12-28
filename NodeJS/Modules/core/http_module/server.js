// PC --> Temporory SERVER - website only visbile to self.
// SERVER - is used to handle request and response.
// 1. 24/7 Internet Connected
// 2. 24/7 Electricity Connected

// development = local server
//  production

const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/plain" }); // response type set
  res.end("HTTP Server api called !");
});

server.listen(400, () => {
  console.log("server started successfully !");
});

// http - hyper text transfer protocol

// http://localhost:3000

// https://www.amazon.in/

// code(text) --> visual

