import { pool } from "../db.js"
import { error } from "console";

export default async function blockUser(req, res, next) {
    try {
        const token = req.body?.token;
        if (!token) {
            return res.status(401).json({ message: "Missing token" });
        }

        const query = await pool.query("SELECT * FROM blocked_users WHERE token =$1",[token]);
        if(query.rowCount>0){
            return res.status(409).json({error:"This token has already submitted the quiz"});
        }
        next();
    } catch (error) {
        console.error("Check Blocked token error:",error);
        res.status(500).json({ message: "Internal server error" });
    }
}