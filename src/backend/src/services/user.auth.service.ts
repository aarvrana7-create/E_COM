import pool from "../db.js";

async function adduser(user: any){
    let check= await pool.query(
        `
            SELECT * FROM users
            WHERE email= $1
        `,
        [user.email]
    )
    if (check.rows.length> 0){
        return {
            code: 409
        }
    }
    let result= await pool.query(
        `
            INSERT INTO users(
                id,
                email,
                first_name,
                last_name,
                password
            )
            VALUES($1, $2, $3, $4, $5)
            RETURNING id
        `,
        [crypto.randomUUID(), user.email, user.f_name, user.l_name, user.password]
    )
    return {
        code: 200,
        data: result.rows
    }
}

export {
    adduser
}