import express from "express";
import dotenv, { config } from "dotenv";
import cors from "cors";
import path from "path";

// importing modules
import globalErrHandler from "./utils/globalErrHandler.js";
import userRouter from "./routes/userRoutes.js";

const app = express();
dotenv.config();
app.use(express.json());
app.use(cors());
// app.static(express.static(path.join(__dirname, "public")));

// app.set("view engine", ejs);
// app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
  res.send("hello world");
});
app.use("/api/v1/users", userRouter);
// test middleware
app.use((req, res, next) => {
  console.log("i am in app.js");
  next();
});

app.all("*", (req, res, next) => {
  const err = new Error("The given route is not defined");
  err.statusCode = 404;
  err.status = "failed";
  next(err);
});
app.use(globalErrHandler);
export default app;
