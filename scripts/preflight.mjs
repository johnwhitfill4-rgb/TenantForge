#!/usr/bin/env node
import { execSync } from "node:child_process";

function run(command, options = {}) {
  try {
    const out = execSync(command, { stdio: ["ignore", "pipe", "pipe"], ...options });
    return { ok: true, output: out.toString().trim() };
  } catch (error) {
    const stderr = error?.stderr?.toString?.().trim?.() ?? String(error);
    return { ok: false, output: stderr };
  }
}

function info(msg) {
  console.log(`ℹ️  ${msg}`);
}

function pass(msg) {
  console.log(`✅ ${msg}`);
}

function warn(msg) {
  console.log(`⚠️  ${msg}`);
}

function fail(msg) {
  console.log(`❌ ${msg}`);
}

info("Running TenantForge preflight checks...");

const nodeVersion = process.version;
if (Number(nodeVersion.slice(1).split(".")[0]) >= 20) {
  pass(`Node.js version is ${nodeVersion} (>=20).`);
} else {
  fail(`Node.js ${nodeVersion} is unsupported. Use Node 20+.`);
  process.exit(1);
}

const npmVersion = run("npm -v");
if (!npmVersion.ok) {
  fail("Unable to read npm version.");
  process.exit(1);
}
pass(`npm version is ${npmVersion.output}.`);

const npmPing = run("npm ping --registry=https://registry.npmjs.org/");
if (npmPing.ok) {
  pass("npm registry connectivity check passed.");
} else {
  fail("npm registry connectivity failed (this blocks npm install).\n");
  warn("If your environment requires a proxy/mirror, configure npm accordingly:");
  console.log("    npm config set registry https://<your-company-registry>/");
  console.log("    npm config set // <your-company-registry> /:_authToken=<TOKEN>");
  console.log("    export HTTP_PROXY=http://proxy:8080 && export HTTPS_PROXY=http://proxy:8080");
  console.log("    unset http_proxy https_proxy");
  console.log("\n--- npm ping output ---");
  console.log(npmPing.output);
  process.exit(1);
}

const envPath = run("test -f .env && echo present || echo missing", { shell: "/bin/bash" });
if (envPath.output === "present") {
  pass(".env file detected.");
} else {
  warn(".env not found. Copy .env.example before running integrations.");
}

pass("Preflight completed.");
