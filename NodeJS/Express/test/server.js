import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filepath = path.join(__dirname, "log.txt");

const saveFile = (req) => {
  const log = req.url + " " + req.method + " \n";
  fs.appendFile(filepath, log, (err) => {
    if (err) {
      console.log("text added !");
    } else {
      console.log(err);
    }
  });
};

app.get("/", (req, res) => {
  saveFile(req);
  res.send("GET request comes !");
});

app.post("/login", (req, res) => {
  saveFile(req);
  res.send("POST request comes !");
});

app.listen(5000, () => {
  console.log("server started successfully !");
});
