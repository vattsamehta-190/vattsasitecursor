import { createDecipheriv, createHash, createHmac, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { BlobPreconditionFailedError, get, put } from "@vercel/blob";
import { cookies } from "next/headers";

// The closet is private. This repo is public, so nothing readable about it lives here:
// CLOSET_PASSWORD and CLOSET_KEY are Vercel environment variables, seed.enc is encrypted
// with CLOSET_KEY, and everything saved in the app goes to private Blob storage.

export const COOKIE = "closet";
export const COOKIE_DAYS = 90;
const DATA = "closet/data.json";
const ATTEMPTS = "closet/attempts.json";

const digest = (text) => createHash("sha256").update(text).digest();
const same = (a, b) => timingSafeEqual(digest(a), digest(b));

function sign(text) {
  // Changing the password or the key signs everyone out.
  return createHmac("sha256", `${process.env.CLOSET_KEY}:${process.env.CLOSET_PASSWORD}`)
    .update(text)
    .digest("hex");
}

export const isConfigured = () => Boolean(process.env.CLOSET_PASSWORD && process.env.CLOSET_KEY);
export const passwordMatches = (sent) => isConfigured() && same(sent, process.env.CLOSET_PASSWORD);

export function newSession() {
  const until = String(Date.now() + COOKIE_DAYS * 864e5);
  return `${until}.${sign(until)}`;
}

export async function isSignedIn() {
  if (!isConfigured()) return false;
  const [until, mark] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  return Boolean(until && mark) && same(mark, sign(until)) && Number(until) > Date.now();
}

export const sameSite = (request) => {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  return URL.canParse(origin) && new URL(origin).host === request.headers.get("host");
};

export const denied = () => Response.json({ error: "Sign in first" }, { status: 401 });
export const asset = (name) => readFile(path.join(process.cwd(), "content/closet", name));

let seed;
export function readSeed() {
  seed ??= asset("seed.enc").then((file) => {
    const box = createDecipheriv("aes-256-gcm", Buffer.from(process.env.CLOSET_KEY, "hex"), file.subarray(0, 12));
    box.setAuthTag(file.subarray(12, 28));
    return JSON.parse(Buffer.concat([box.update(file.subarray(28)), box.final()]).toString("utf8"));
  });
  return seed;
}

// Returns null only when the file truly isn't there. Any other failure throws, so an
// outage can never look like an empty closet and overwrite the real one.
async function load(name) {
  const file = await get(name, { access: "private", useCache: false });
  if (!file) return null;
  return { value: await new Response(file.stream).json(), etag: file.blob.etag };
}

async function change(name, edit) {
  for (let tries = 0; ; tries++) {
    const saved = await load(name);
    const next = await edit(saved?.value ?? null);
    try {
      await put(name, JSON.stringify(next), {
        access: "private",
        contentType: "application/json",
        ...(saved ? { allowOverwrite: true, ifMatch: saved.etag } : { allowOverwrite: false }),
      });
      return next;
    } catch (error) {
      const raced = error instanceof BlobPreconditionFailedError || (!saved && (await load(name)));
      if (!raced || tries > 4) throw error;
    }
  }
}

// Adds pieces that ship in seed.enc once each, so a deleted piece stays deleted.
async function withSeed(state) {
  const { pieces, wears, log = {}, fills = {} } = await readSeed();
  const now = state ?? { pieces: {}, wears: { ...wears }, seeded: [] };
  for (const [id, piece] of Object.entries(pieces)) {
    if (now.seeded.includes(id)) continue;
    now.seeded.push(id);
    now.pieces[id] ??= piece;
  }
  for (const [id, worn] of Object.entries(log)) {
    if (now.seeded.includes(id)) continue;
    now.seeded.push(id);
    now.wears[id] ??= worn;
  }
  // Later details for saved pieces and outfits, applied once: blanks are filled, lists are added to.
  for (const [id, details] of Object.entries(fills)) {
    if (now.seeded.includes(id)) continue;
    now.seeded.push(id);
    for (const [key, fields] of Object.entries(details)) {
      const saved = now.pieces[key] ?? now.wears[key];
      if (!saved) continue;
      for (const [field, value] of Object.entries(fields))
        saved[field] = Array.isArray(value) ? [...new Set([...(saved[field] ?? []), ...value])] : saved[field] || value;
    }
  }
  return now;
}

export const readCloset = async () => withSeed((await load(DATA))?.value ?? null);

export const writeCloset = (op, list, id, data) =>
  change(DATA, async (saved) => {
    const state = await withSeed(saved);
    if (op === "delete") delete state[list][id];
    else state[list][id] = op === "update" ? { ...state[list][id], ...data } : data;
    return state;
  });

// Counts the try before checking the password: 10 per address in 15 minutes, 100 an hour in all.
export async function mayTry(address) {
  const who = sign(`address:${address}`).slice(0, 24);
  let allowed = true;
  await change(ATTEMPTS, (saved) => {
    const tries = (saved ?? []).filter((t) => t.at > Date.now() - 36e5);
    const mine = tries.filter((t) => t.who === who && t.at > Date.now() - 9e5);
    allowed = mine.length < 10 && tries.length < 100;
    return allowed ? [...tries, { who, at: Date.now() }] : tries;
  });
  return allowed;
}
