import { Router } from "express";
import passport from "../config/passport.js";
import pool from "../db.js";
import { addUser } from "../controllers/user.auth.controller.js";


let auth_route= Router()

auth_route.use(passport.initialize())
auth_route.use(passport.session())
auth_route.post("/adduser", addUser)
auth_route.get('/auth/google', passport.authenticate('google', {scope: ["email", "profile"]}))
auth_route.get('/auth/google/callback', passport.authenticate('google', {
    failureRedirect: 'http://localhost:5173'
}),
(req, res)=>{
    res.redirect('http://localhost:5173/after-login')
}
)
export default auth_route