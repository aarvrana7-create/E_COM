import * as userServices from "../services/user.auth.service.js" ;
import bcrypt from "bcrypt"

async function addUser(req:any, res:any){

    console.log("Resuest body in controller user: ", req.body)
    req.body.password= await bcrypt.hash(req.body.password, 10)
    let stuff= await userServices.adduser(req.body)
    if (stuff.code=== 409){
        return res.status(409).json({
            message: "User already exists!"
        })
    }
    console.log("Data that came from userAdd service: ", stuff)

    return res.status(201).json({
        message: "User created successfully",
        data: stuff.data,
        path: 'http://localhost:5173/home'
    })
}

export {
    addUser
}