import request from "supertest";
import app from "../src/app";
import { initDb } from "../src/db";

beforeAll(async () => {
  const db = await initDb();
  await db.run("DELETE FROM users"); // clean table
});

describe("Users API", () => {
  it("should create a user", async () => {
    const res = await request(app).post("/users").send({ name: "Alice" });
    expect(res.status).toBe(201);
    expect(res.body.name).toBe("Alice");
  });

  it("should fetch users", async () => {
    const res = await request(app).get("/users");
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });
});
