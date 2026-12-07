import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";

const bundledFile = path.join(process.cwd(), "data", "db.json");
const tmpFile = path.join("/tmp", "equb-db.json");
let useTmpFallback = false;
let warnedTmpFallback = false;

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (url && token) {
    return { url: url.replace(/\/$/, ""), token };
  }
  return null;
}

function getDbKey() {
  return process.env.EQUB_DB_KEY || "equb:db";
}

function isServerlessEnv() {
  return Boolean(
    process.env.VERCEL ||
      process.env.NETLIFY ||
      process.env.AWS_LAMBDA_FUNCTION_NAME ||
      process.env.AWS_EXECUTION_ENV
  );
}

async function readJsonFile(targetPath) {
  try {
    return JSON.parse(await fs.readFile(targetPath, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return null;
  }
}

async function readBundledOrEmpty() {
  return (await readJsonFile(bundledFile)) ?? { users: [], equbs: [] };
}

async function redisCommand(config, args) {
  const res = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(args),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Redis storage request failed (${res.status})`);
  }
  const data = await res.json();
  if (data.error) {
    throw new Error(`Redis storage error: ${data.error}`);
  }
  return data.result;
}

export async function readDb() {
  const redis = getRedisConfig();
  if (redis) {
    const raw = await redisCommand(redis, ["GET", getDbKey()]);
    if (typeof raw === "string" && raw.length > 0) {
      return JSON.parse(raw);
    }
    const seed = await readBundledOrEmpty();
    await redisCommand(redis, ["SET", getDbKey(), JSON.stringify(seed)]);
    return seed;
  }

  if (process.env.EQUB_DB_PATH) {
    const customPath = path.resolve(process.env.EQUB_DB_PATH);
    return (await readJsonFile(customPath)) ?? (await readBundledOrEmpty());
  }

  if (useTmpFallback || isServerlessEnv()) {
    const fromTmp = await readJsonFile(tmpFile);
    if (fromTmp) return fromTmp;
  }

  return await readBundledOrEmpty();
}

async function writeDb(db) {
  const redis = getRedisConfig();
  if (redis) {
    await redisCommand(redis, ["SET", getDbKey(), JSON.stringify(db)]);
    return;
  }

  const targetPath = process.env.EQUB_DB_PATH
    ? path.resolve(process.env.EQUB_DB_PATH)
    : useTmpFallback
      ? tmpFile
      : bundledFile;

  const serialized = JSON.stringify(db, null, 2);

  try {
    await fs.mkdir(path.dirname(targetPath), { recursive: true });
    await fs.writeFile(targetPath, serialized);
  } catch (error) {
    const isReadOnly =
      error.code === "EROFS" || error.code === "EACCES" || error.code === "EPERM";
    if (isReadOnly && targetPath !== tmpFile && !process.env.EQUB_DB_PATH) {
      useTmpFallback = true;
      if (!warnedTmpFallback) {
        warnedTmpFallback = true;
        console.warn(
          "Equb storage: bundled data/db.json is read-only; falling back to ephemeral /tmp/equb-db.json. Configure UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN (or KV_REST_API_URL/TOKEN) for persistent deployed storage."
        );
      }
      await fs.writeFile(tmpFile, serialized);
      return;
    }
    throw error;
  }
}

let queue = Promise.resolve();

export function mutate(change) {
  const run = queue.then(async () => {
    const db = await readDb();
    const result = await change(db);
    await writeDb(db);
    return result;
  });
  queue = run.catch(() => {});
  return run;
}

export const newId = (prefix) => `${prefix}_${randomUUID().slice(0, 8)}`;
