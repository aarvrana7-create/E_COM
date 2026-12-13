import "dotenv/config";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import passport from "passport";
import pool from "../db.js";
import { access } from "node:fs";
import { Result } from "pg";

passport.use(
  new GoogleStrategy(
    {clientID: process.env.CLIENT_ID!,
      clientSecret: process.env.CLIENT_SECRET!,
      
      callbackURL: "http://192.168.43.7:5000/auth/google/callback",
    },

    async (access_token, refresh_token, profile, done) => {
      try {
        console.log("Access token: ", access_token);
        console.log("Refresh token: ", refresh_token);
        console.log("Profile: ", profile);
        console.log("Done: ", done);
        console.log("Email: ", profile._json.email)

        let r1 = await pool.query(
          `
            SELECT * FROM users
            WHERE google_id= $1
            `,
          [profile.id],
        );

        if (r1.rows.length > 0) {
          console.log("User found!\nUser data: ", r1.rows[0]);
          return done(null, r1.rows[0]);
        }
        let r2 = await pool.query(
          `
            INSERT INTO users(
                id,
                google_id,
                name,
                first_name,
                last_name,
                email
            )
            VALUES($1, $2, $3, $4, $5, $6)
            `,
          [
            crypto.randomUUID(),
            profile.id,
            profile.username,
            profile.name?.givenName,
            profile.name?.familyName|| null,
            profile._json.email,
          ],
        );
        done(null, r2.rows[0]);
      } catch (err) {
        return done(err as Error);
      }
    },
  ),
);


passport.serializeUser((user, done)=>{
  console.log("Serialized data: ", user);
  
    done(null, user.id)
})
passport.deserializeUser(async (id, done)=>{
    let result= await pool.query(
        `
        SELECT * FROM users
        WHERE id=$1
        `,
        [id]
    )
    if (result.rows.length===0){
        return done(null, false)
    }
    console.log("Deserialized: ", result.rows[0])
    done(null, result.rows[0])
})

export default passport