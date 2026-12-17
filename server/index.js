import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, name: "Грамотей AI API", version: "1.0.0" });
});

// Бұл endpoint келесі кезеңде деректер базасы мен аккаунттар үшін кеңейтіледі.
app.post("/api/compare", (req, res) => {
  const { expected, actual } = req.body ?? {};
  if (typeof expected !== "string" || typeof actual !== "string") {
    return res.status(400).json({ error: "expected және actual мәтіндері қажет." });
  }
  res.json({ expected, actual, received: true });
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Грамотей AI API: http://localhost:${port}`));
