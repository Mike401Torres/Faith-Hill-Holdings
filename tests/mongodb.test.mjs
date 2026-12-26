import assert from "node:assert/strict";
import { test } from "node:test";
import mongoose from "mongoose";
import { connectToDatabase } from "../lib/mongodb.ts";

test("failed connections can be retried, concurrent callers share one attempt, and healthy connections are reused", async (t) => {
  const originalUri = process.env.MONGODB_URI;
  process.env.MONGODB_URI = "mongodb://127.0.0.1:27017/connection-test";
  const failure = new Error("Database temporarily unavailable");
  const healthy = { connection: { readyState: 1 } };
  let attempts = 0;
  t.mock.method(mongoose, "connect", () => {
    attempts += 1;
    return attempts === 1 ? Promise.reject(failure) : Promise.resolve(healthy);
  });
  t.after(() => {
    if (originalUri === undefined) delete process.env.MONGODB_URI;
    else process.env.MONGODB_URI = originalUri;
  });

  const failedRequests = await Promise.allSettled([
    connectToDatabase(),
    connectToDatabase(),
  ]);
  assert.equal(attempts, 1);
  assert.ok(
    failedRequests.every(
      (result) => result.status === "rejected" && result.reason === failure,
    ),
  );

  const recoveredRequests = await Promise.all([
    connectToDatabase(),
    connectToDatabase(),
  ]);
  assert.equal(attempts, 2);
  assert.ok(recoveredRequests.every((result) => result === healthy));
  assert.equal(await connectToDatabase(), healthy);
  assert.equal(attempts, 2);
});
