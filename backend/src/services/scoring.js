import { count } from "console";
import { pool } from "../db.js";

export async function getCountsOfQuestions(questionId){
    const res=await pool.query(
        `SELECT option_value,count FROM responses WHERE question_id=$1 ORDER BY option_value ASC`,[questionId]);
    const map=new Map();
    for(const r of res.rows) map.set(r.option_value,Number(r.count));

    const result = [];
    for(let i=1;i<=4;i++){
        result.push({option_value:i,count:map.get(i)?? 0});
    }
    return result;
}

export async function computeRanks(counts){
    const sorted=[...counts].sort((a,b)=>{
        if(b.count!==a.count) return b.count-a.count;
        return b.option_value-a.option_value;
    })

    const rankMap=new Map();
    let rank=4;
    for(const s of sorted){
        rankMap.set(s.option_value,rank);
        rank=rank-1;
    }

    const result=counts.map((c)=>({
        option_value:c.option_value,
        count:c.count,
        rank:rankMap.get(c.option_value)?? 1
    }));
    return result;
}