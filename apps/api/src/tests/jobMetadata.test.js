import test from "node:test";
import assert from "node:assert/strict";
import { postJob } from "../controllers/jobController.js";
import { JOB_LIMITS } from "../validators/job.js";

function createResponse() {
  return {
    statusCode: 200,
    payload: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.payload = payload;
      return this;
    }
  };
}

function validJob(overrides = {}) {
  return {
    clientId: "usr_job_caps",
    title: "Build a landing page",
    description: "Create a concise landing page for a service business.",
    budgetMin: 100,
    budgetMax: 300,
    categoryId: "web-development",
    skills: ["javascript", "css"],
    ...overrides
  };
}

test("postJob accepts normal job metadata", async () => {
  const response = createResponse();

  await postJob({ body: validJob() }, response);

  assert.equal(response.statusCode, 201);
  assert.equal(response.payload.success, true);
  assert.equal(response.payload.data.title, "Build a landing page");
});

const oversizedCases = [
  ["title", { title: "x".repeat(JOB_LIMITS.title + 1) }],
  ["description", { description: "x".repeat(JOB_LIMITS.description + 1) }],
  ["categoryId", { categoryId: "x".repeat(JOB_LIMITS.categoryId + 1) }],
  ["skill name", { skills: ["x".repeat(JOB_LIMITS.skill + 1)] }],
  ["skills array", { skills: Array.from({ length: JOB_LIMITS.skills + 1 }, () => "javascript") }]
];

for (const [name, overrides] of oversizedCases) {
  test(`postJob rejects oversized ${name}`, async () => {
    const response = createResponse();

    await postJob({ body: validJob(overrides) }, response);

    assert.equal(response.statusCode, 400);
    assert.equal(response.payload.success, false);
    assert.equal(typeof response.payload.message, "string");
  });
}
