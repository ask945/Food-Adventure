import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import submitRouter from "./routes/submit.js";
import resultsRouter from "./routes/result.js";
import healthRouter from "./routes/health.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/submit", submitRouter);
app.use("/api/results", resultsRouter);
app.use("/api/health", healthRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});