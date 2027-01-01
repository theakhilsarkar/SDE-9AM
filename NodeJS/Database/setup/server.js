import mongoose from "mongoose";

// database import -> connect -> crud

mongoose
  .connect("mongodb://localhost:27017/setup")
  .then(() => console.log("db connected successfully !"))
  .catch((err) => console.log(err));


  // mongodb setup

  // new project --> monday


