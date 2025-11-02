import express from "express";
import { create, getAllUsers, updates, deleteUser } from "../controller/controller.js";

const userRoute = express.Router();

userRoute.get("/", getAllUsers);
userRoute.post("/", create);
userRoute.put("/:id", updates);
userRoute.delete("/:id", deleteUser);

export default userRoute;
