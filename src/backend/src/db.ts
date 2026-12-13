import pg from 'pg';
import "dotenv/config"
let { Pool }= pg
 
let pool= new Pool({
    user: "postgres",
    password: process.env.DB_PASSWORD,
    host: 'localhost',
    database: 'e_com'
})
export default pool
