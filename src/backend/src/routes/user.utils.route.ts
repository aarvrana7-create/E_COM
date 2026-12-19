import { Router } from "express";
import { getMe } from "../controllers/user.utils.controller.js";

let user_route= Router()

user_route.get("/getme", getMe)

export default user_route