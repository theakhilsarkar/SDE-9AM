import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const logFilePath = path.join(__dirname, "log.txt");

const server = http.createServer((req, res) => {
  // date
  const date = new Date();
  const dateTime = date.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

  // 12/12/2026 08:90 AM
  const dayStatus = date.getHours() >= 12 ? "PM" : "AM";
  //   const dateTime =
  //     date.getDate() +
  //     "/" +
  //     date.getMonth() +
  //     "/" +
  //     date.getFullYear() +
  //     " " +
  //     date.getHours() +
  //     ":" +
  //     date.getMinutes() +
  //     ":" +
  //     date.getSeconds() +
  //     " " +
  //     dayStatus;

  // method - GET,POST,PUT,DELETE
  const method = req.method;
  // url - route
  const url = req.url;
  // ip - unique identification of the device.
  const ip = req.socket.remoteAddress || "N/A";
  const logText = dateTime + " " + method + " " + url + " " + ip + "\n";

  fs.appendFile(logFilePath, logText, (err) => {
    if (err) {
      console.log(err);
    } else {
      console.log("log added successfully !");
    }
  });

  res.writeHead(200, { "Content-type": "text/plain" });
  res.end("api called !");
});

server.listen(4040, () => {
  console.log("server started successfully !");
});

// www.google.com/ -> /
// www.google.com/changePassword -> /changePassword


// www.google.com --> domain name unique accross the world
// www.google.com/login
// www.google.com/home
// www.google.com/profile