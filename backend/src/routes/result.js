import { pool } from "../db.js";
import express from "express";
import { getCountsOfQuestions,computeRanks } from "../services/scoring.js";
import { error } from "console";

const router = express.Router();

router.get("/",async(req,res)=>{
    try {
        const q = await pool.query("SELECT id FROM questions ORDER BY id ASC");
        const rows=q.rows;
        const all=[];

        for(const r of rows){
            const question_id=Number(r.id);
            const counts=await getCountsOfQuestions(question_id);
            const ranked=await computeRanks(counts);
            all.push({
                question_id,
                options: ranked
            });
        }
        return res.json({data:all});
    } catch (error) {
        console.error("GET/api/results/error:",error);
        return res.status(500).json({error:"Internal server error"});
    }
})

router.get("/:questionId",async(req,res)=>{
    const questionId=Number(req.params.questionId);
    if(!questionId||isNaN(questionId)){
        return res.status(400).json({error:"Invalid question id"});
    }
    try {
        const counts=await getCountsOfQuestions(questionId);
        const rank = await computeRanks(counts);
        return res.json({question_id:questionId,options:rank});
    } catch (error) {
        console.error("GET/api/results/:questionId/error:",error);
        return res.status(500).json({error:"Internal server error"});
    }
});

export default router;