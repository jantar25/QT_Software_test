import express from "express";
import cors from "cors";
import userRouter from "./routes/user";

const app = express();
app.use(express.json());

app.use(cors({
  origin: 'http://localhost:3000'
}));

app.use("/users", userRouter);

app.get("/", (_req, res) => res.send({ ok: true }));

export default app;
