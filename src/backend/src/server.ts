import express from "express";
import session from 'express-session'
import 'dotenv/config'
import auth_route from "./routes/auth.google.route.js";
import shop_route from "./routes/user.shop.route.js";
import passport from "./config/passport.js";
import cors from 'cors';
import user_route from "./routes/user.route.js";

const app = express();
const PORT = 5000;

app.use(cors({
  origin: "http://192.168.43.7:5173",
  credentials: true
}))
app.use(session({
  secret: process.env.SESSION_SECRET!,
  resave: false,
  saveUninitialized:false,
  cookie:{
    httpOnly: true,
    secure:false,
    sameSite:'lax',
    maxAge: 24* 60* 60* 1000
  }
}))
app.use(express.json())
app.use(passport.initialize())


app.use(passport.session())
app.use(auth_route)
app.use(shop_route)
app.use(user_route)
app.listen(PORT, "0.0.0.0", () => {
  console.log('Session secret: ', process.env.SESSION_SECRET!)
  console.log(`Server running on 5000`);
});