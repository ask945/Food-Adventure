import { pool } from "../db.js";
import blockUser from "../middleware/blockuser.js";
import { getCountsOfQuestions,computeRanks } from "../services/scoring.js";
import express from "express";

const router=express.Router();
router.post("/", blockUser, async (req, res) => {
    const body = req.body;
    const token= body.token;
    const answers = body.answers;

    if(!token || !Array.isArray(answers) || answers.length===0){
        return res.status(400).json({error:"Invalid payload"});
    }

    const client=await pool.connect();
    try{
        await client.query("BEGIN");
        for(const a of answers){
            await client.query(
                `INSERT INTO responses VALUES($1,$2,1)
                ON CONFLICT (question_id,option_value)
                DO UPDATE SET count=responses.count+1`,[a.question_id,a.option_value]
            );
        }

        let totalscore=0;
        const scores = [];

        for(const a of answers){
            const counts=await getCountsOfQuestions(a.question_id);
            const ranked=await computeRanks(counts);
            const chosen=ranked.find((r)=>r.option_value===a.option_value);
             if (!chosen) {
                scores.push({
                    question_id: a.question_id,
                    option_value: a.option_value,
                    count: 0,
                    rank: 1
                });
            totalscore += 1;
            } 
            else {
                scores.push({
                    question_id: a.question_id,
                    option_value: a.option_value,
                    count: chosen.count,
                    rank: chosen.rank
                });
            totalscore += chosen.rank;
            }
        }

        await client.query("INSERT INTO blocked_users (token) VALUES ($1)", [token]);
        await client.query("COMMIT");
        return res.json({
            totalscore,
            scores
        });
    }
    catch (err) {
        await client.query("ROLLBACK");
        console.error("submit error:", err);
        return res.status(500).json({ error: "Internal server error" });
    } finally {
        client.release();
    }
});

export default router;

