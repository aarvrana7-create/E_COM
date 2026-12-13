async function getMe(req:any, res:any) {
    let stuff= req.user
    console.log("Cookie in getME (controller): ", stuff)
    res.json({
        message: "Stuff is here",
        data: {
            id: stuff.id,
            email: stuff.email,
            role: stuff.role
        }
    })
}

export {
    getMe
}