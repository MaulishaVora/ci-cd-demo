const request = require("supertest");
const express = require("express");

const app = express();
app.get("/", (req, res) => {
  res.send("CI/CD pipeline is working!");
});

test("GET / returns success message", async () => {
  const response = await request(app).get("/");
  expect(response.text).toBe("CI/CD pipeline is working!");
});
