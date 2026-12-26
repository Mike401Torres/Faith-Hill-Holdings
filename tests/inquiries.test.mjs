import assert from "node:assert/strict";
import { test } from "node:test";
import { createDemoInquiries } from "../lib/demo-inquiries.ts";
import { filterInquiries, paginateInquiries } from "../lib/inquiries.ts";

const inquiries = createDemoInquiries(new Date("2026-12-26T17:00:00Z"));
const defaults = { query: "", inquiryType: "", status: "", source: "" };

test("demo has 500 unique, fictional records with reserved contacts, sorted newest first", () => {
  assert.equal(inquiries.length, 500);
  assert.equal(new Set(inquiries.map((row) => row.id)).size, 500);
  assert.equal(new Set(inquiries.map((row) => row.fullName)).size, 500);
  assert.ok(
    inquiries.every(
      (row) =>
        row.email.endsWith("@example.com") && /555-01\d{2}$/.test(row.phone),
    ),
  );
  assert.ok(
    inquiries.every(
      (row, index) => !index || row.createdAt < inquiries[index - 1].createdAt,
    ),
  );
  assert.equal(new Set(inquiries.map((row) => row.source)).size, 3);
  assert.equal(new Set(inquiries.map((row) => row.status)).size, 4);
});

test("search matches name, email, punctuation-independent phone, and message without regex interpretation", () => {
  for (const query of [
    "  AVERY BENNETT ",
    inquiries[0].email,
    inquiries[0].phone.replace(/\D/g, ""),
    "two-bedroom",
  ]) {
    const results = filterInquiries(inquiries, { ...defaults, query });
    assert.ok(results.some((row) => row.id === inquiries[0].id));
  }
  assert.equal(
    filterInquiries(inquiries, { ...defaults, query: ".*" }).length,
    0,
  );
  assert.equal(
    filterInquiries(inquiries, { ...defaults, query: "not-a-real-match-9999" })
      .length,
    0,
  );
});

test("combined filters use intersections and search works on live-shaped records too", () => {
  const filters = {
    query: "",
    inquiryType: "housing",
    status: "new",
    source: "website_form",
  };
  const results = filterInquiries(inquiries, filters);
  assert.ok(results.length > 0);
  assert.ok(
    results.every(
      (row) =>
        row.inquiryType === "housing" &&
        row.status === "new" &&
        row.source === "website_form",
    ),
  );
  assert.equal(
    filterInquiries(
      [{ ...inquiries[0], id: "live-id", fullName: "José Example" }],
      { ...defaults, query: "jose" },
    ).length,
    1,
  );
});

test("pagination covers all records without repeats and clamps invalid and empty pages", () => {
  const seen = [];
  for (let page = 1; page <= 20; page++) {
    const result = paginateInquiries(inquiries, page);
    assert.equal(result.items.length, 25);
    assert.equal(result.totalPages, 20);
    seen.push(...result.items.map((row) => row.id));
  }
  assert.equal(new Set(seen).size, 500);
  assert.equal(paginateInquiries(inquiries, 999).page, 20);
  assert.equal(paginateInquiries(inquiries, -10).page, 1);
  assert.equal(paginateInquiries([], 999).page, 1);
  assert.equal(paginateInquiries([], 1).items.length, 0);
});
