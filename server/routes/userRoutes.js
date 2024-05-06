import { Router } from "express";
import { getAllUsers, signUp, login } from "../controllers/user.controller.js";

const router = Router();

router.post("/user/signup", signUp);
router.post("/user/login", login);
router.get("/getUsers", getAllUsers);

export default router;
