import { Router } from "express";
import { addshop } from "../controllers/user.shop.controller.js";

let shop_route= Router()

shop_route.post("/addshop/", addshop)
export default shop_route