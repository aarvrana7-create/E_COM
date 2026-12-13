import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/Home.tsx";
import SignUp from "./pages/Signup.tsx";
import ShopPage from "./pages/Shop.tsx";
import CallBackPage from "./pages/Callback.tsx";
import NewShop from "./pages/NewShop.tsx";
import SignIn from "./pages/Signin.tsx";

interface User{
  id:string|null,
  email:string|null,
  role:string|null,
  shop_id: string |null
}
export default function App(){
  let [user, setUser]= useState<User>()
  
  
  return(
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SignUp />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/signin" element={<SignIn />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}