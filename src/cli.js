#!/usr/bin/env node
import { run } from "./index.js";

const args = process.argv.slice(2);

const deploymentId = args[0];
const token = args[1] || process.env.VERCEL_TOKEN;

if (!deploymentId || !token) {
  console.log("Usage: vercel-source-downloader <deployment-id> <token>");
  console.log("Or set VERCEL_TOKEN in your environment.");
  process.exit(1);
}

run({ deploymentId, token }).catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});