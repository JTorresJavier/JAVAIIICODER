import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { connectDB } from "./config/db.js";
import apiRouter from "./routes/index.js";

const app = express();
const PORT = process.env.PORT || 8000;


app.listen(PORT, () => {
  console.log(`🚀 Server on http://localhost:${PORT}`);
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

app.use("/api", apiRouter);

app.get("/", (req, res) => {
  res.send("API OK 🚀");
});

export default app;
