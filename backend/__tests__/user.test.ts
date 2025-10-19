import request from "supertest";
import { beforeAll, describe, it, expect } from "@jest/globals";

import app from "../src/app";
import { initDb } from "../src/db";
import { getTypes } from "../src/proto";
import crypto from "crypto";
import { ensureKeypair, sha384 } from "../src/crypto";

beforeAll(async () => {
  await initDb();
});

describe("Users export protobuf", () => {
  it("creates a user and exports protobuf that decodes and verifies", async () => {
    const createRes = await request(app)
      .post("/users")
      .send({ email: "alice@example.com", role: "user", status: "active" })
      .expect(201);

    const exportRes = await request(app)
      .get("/users/export")
      .expect(200)
      .expect("Content-Type", /application\/octet-stream/);

    const buf = exportRes.body instanceof Buffer ? exportRes.body : Buffer.from(exportRes.body);

    const { UsersList } = await getTypes();
    const decoded = UsersList.decode(buf);
    const asObj = UsersList.toObject(decoded, { longs: String, bytes: Buffer });

    expect(asObj.users.length).toBeGreaterThan(0);
    const u = asObj.users.find((x: any) => x.email === "alice@example.com");

    expect(u).toBeDefined();
    // u.emailHash and u.signature are Buffers (or Uint8Array)
    const hashBuf: Buffer = Buffer.from(u.emailHash as any);
    const sigBuf: Buffer = Buffer.from(u.signature as any);

    // get server public key
    const kp = ensureKeypair();
    // Verify signature of hash (pre-hashed)
    const verified = crypto.verify(null as any, hashBuf, kp.publicKeyPem, sigBuf);
    expect(verified).toBe(true);
  });
});
