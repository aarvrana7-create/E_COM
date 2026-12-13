import pool from "../db.js";

async function addshopservice(name:string, user_id:string) {

    let result= await pool.query(
        `
        INSERT INTO shops(id, name, owner_id) 
        VALUES($1, $2, $3) 
        RETURNING *
        `,
        [crypto.randomUUID(), name, user_id]
    )
    if (result.rows.length=0){
        return {
            status: 404,
            data: result.rows
        }
    }
    return{
        status: 200,
        data: result.rows
    }


    
}
export {
    addshopservice
}