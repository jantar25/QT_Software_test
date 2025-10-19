import { Router } from "express";
import { initDb, openDb } from "../db";
import { signData, ensureKeypair } from "../crypto";
import { getTypes } from "../proto";

const router = Router();

// ensure DB is initialized
initDb().catch(err => {
  console.error("DB init failed", err);
  process.exit(1);
});

// Create user
router.post("/", async (req, res) => {
  const { email, role = "user", status = "active" } = req.body;
  if (!email) return res.status(400).json({ error: "email required" });

  const createdAt = new Date().toISOString();

  const signature = signData(email)

  try {
    const db = await openDb();
    const result = await db.run(
      `INSERT INTO users (email, role, status, createdAt, signature)
      VALUES (?, ?, ?, ?, ?)`,
      email,
      role,
      status,
      createdAt,
      signature
    );

    const id = result.lastID;
    res.status(201).json({ message: "User created successfully", user: { id, email, role, status, createdAt } });
  } catch (err: any) {
    // Check for the SQLite unique constraint error
    if (err.code === "SQLITE_CONSTRAINT" && err.message.includes("UNIQUE")) {
      return res.status(409).json({ error: "Email already in use." });
    }
  }
});

// List users (regular JSON)
router.get("/", async (_req, res) => {
  const db = await openDb();
  const rows = await db.all(`SELECT id, email, role, status, createdAt FROM users ORDER BY id DESC`);
  res.json(rows);
});

// Update user
router.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { email, role, status } = req.body;
  const db = await openDb();

  if (email) {
    if (!/\S+@\S+\.\S+/.test(email)) {
      return res.status(400).json({ error: "Invalid email format." });
    }
    const signature = signData(email);
    await db.run(
      `UPDATE users SET email=?, role=?, status=?, signature=? WHERE id=?`,
      email,
      role || "user",
      status || "active",
      signature,
      id
    );
  } else {
    await db.run(
      `UPDATE users SET role=?, status=? WHERE id=?`,
      role || "user",
      status || "active",
      id
    );
  }
  const row = await db.get(`SELECT id, email, role, status, createdAt FROM users WHERE id=?`, id);
  res.status(200).json(row);
});

// Delete
router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const db = await openDb();
  await db.run(`DELETE FROM users WHERE id=?`, id);
  res.status(204).send();
});

/**
 * /users/export
 * returns UsersList protobuf bytes (application/octet-stream)
 * Each user includes signature and emailHash bytes so the frontend can verify.
 * Also exposes public key at /users/publicKey (as PEM)
 */
router.get("/export", async (_req, res) => {
  const db = await openDb();
  const rows = await db.all(`SELECT id, email, role, status, createdAt, signature FROM users ORDER BY id ASC`);

  const { UsersList } = await getTypes();

  const usersProto = rows.map((r: any) => ({
    id: r.id,
    email: r.email,
    role: r.role,
    status: r.status,
    createdAt: r.createdAt,
    signature: r.signature
  }));

  const payload = { users: usersProto };
  const err = UsersList.verify(payload);
  if (err) return res.status(500).json({ error: err });

  const message = UsersList.create(payload);
  const buffer = UsersList.encode(message).finish();

  res.setHeader("Content-Type", "application/octet-stream");
  res.send(buffer);
});

// Endpoint to fetch server public key (PEM) encoded in protobuf message (optional)
router.get("/publicKey", async (_req, res) => {
  const { publicKeyPem, algorithm } = ensureKeypair();
  const { PublicKey } = await getTypes();
  const msg = PublicKey.create({
    algorithm,
    key: Buffer.from(publicKeyPem, "utf8")
  });
  const buf = PublicKey.encode(msg).finish();
  res.setHeader("Content-Type", "application/octet-stream");
  res.send(buf);
});

export default router;
