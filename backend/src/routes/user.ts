import { Router } from "express";
import { openDb } from "../db";

const router = Router();

router.get("/", async (req, res) => {
  const db = await openDb();
  const users = await db.all("SELECT * FROM users");
  res.json(users);
});

router.post("/", async (req, res) => {
  const { name } = req.body;
  const db = await openDb();
  const result = await db.run("INSERT INTO users (name) VALUES (?)", name);
  res.status(201).json({ id: result.lastID, name });
});

export default router;
