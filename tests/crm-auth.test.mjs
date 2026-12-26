import assert from "node:assert/strict";
import { test } from "node:test";
import { hasCrmAccess, CRM_USERNAME } from "../lib/crm-auth.ts";

const password = "test-password-only-not-a-real-credential";
const basic = (user, pass) =>
  `Basic ${Buffer.from(`${user}:${pass}`).toString("base64")}`;

test("CRM rejects missing configuration, missing or malformed credentials, and wrong logins", () => {
  assert.equal(hasCrmAccess(null, password), false);
  assert.equal(hasCrmAccess(basic(CRM_USERNAME, password), undefined), false);
  for (const header of [
    "Bearer token",
    "Basic !!!",
    basic("someone-else", password),
    basic(CRM_USERNAME, "wrong"),
    "Basic ",
  ]) {
    assert.equal(hasCrmAccess(header, password), false);
  }
});

test("CRM accepts only the configured credentials using the Basic scheme", () => {
  assert.equal(hasCrmAccess(basic(CRM_USERNAME, password), password), true);
  assert.equal(
    hasCrmAccess(
      basic(CRM_USERNAME, password).replace("Basic", "basic"),
      password,
    ),
    true,
  );
});
