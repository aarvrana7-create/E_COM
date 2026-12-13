import { addshopservice } from "../services/user.shop.service.js";

export async function addshop(req:any, res:any) {
    console.log("User in controller (shop): ", req.user)
    console.log("Req.params.name in controller: ", req.body);
    
    let stuff= await addshopservice(req.body.name, req.user.id)
    
    console.log("Stuff: ", stuff)
    return res.json(stuff)
}