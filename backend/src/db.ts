import sqlite3 from "sqlite3";
import { open } from "sqlite";
import dotenv from "dotenv";

dotenv.config();

const DB_FILE = process.env.DB_FILE || "./database.sqlite";

export async function openDb() {
  return open({
    filename: DB_FILE,
    driver: sqlite3.Database
  });
}

export async function initDb() {
  const db = await openDb();
  await db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      role TEXT NOT NULL,
      status TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      signature BLOB NOT NULL
    );
  `);
  return db;
}