import express from "express";
import dotenv, { config } from "dotenv";
import cors from "cors";
import path from "path";

const app = express();
dotenv.config();
app.use(cors());
// app.static(express.static(path.join(__dirname, "public")));

// app.set("view engine", ejs);
// app.set("views", path.join(__dirname, "views"));

// test middleware
app.use((req, res, next) => {
  console.log("i am in app.js");
  next();
});

export default app;
