import { Router } from "express";
import { createUser, getAllUsers } from "../controllers/user.controller.js";

const router = Router();

router.post("/user/signup", createUser);
router.get("/getUsers", getAllUsers);

export default router;
