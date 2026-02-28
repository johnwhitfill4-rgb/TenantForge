#!/usr/bin/env node
import { setTimeout as delay } from "node:timers/promises";

const [url = "http://127.0.0.1:3000", timeoutSecArg = "45"] = process.argv.slice(2);
const timeoutMs = Number(timeoutSecArg) * 1000;
const start = Date.now();

async function check() {
  try {
    const response = await fetch(url, { method: "GET" });
    if (response.ok || response.status === 307 || response.status === 308) return true;
  } catch {
    return false;
  }
  return false;
}

while (Date.now() - start < timeoutMs) {
  if (await check()) {
    console.log(`ready:${url}`);
    process.exit(0);
  }
  await delay(1000);
}

console.error(`timeout waiting for ${url}`);
process.exit(1);
