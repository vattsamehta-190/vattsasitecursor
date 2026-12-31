import { get, put } from "@vercel/blob";
import { homeCity } from "@/content/site";

const FILE = "location.json";

// Letters (any alphabet), spaces and . , ' - only, so nothing odd can land on the homepage.
const CITY = /^[\p{L}\p{M}][\p{L}\p{M} .,'’-]{0,59}$/u;

export function cleanCity(value) {
  const city = typeof value === "string" ? value.trim() : "";
  return CITY.test(city) ? city : null;
}

const home = { city: homeCity, updatedAt: null };

export async function readLocation() {
  try {
    const file = await get(FILE, { access: "private", useCache: false });
    if (!file?.stream) return home;
    const saved = await new Response(file.stream).json();
    const city = cleanCity(saved.city);
    return city ? { city, updatedAt: saved.updatedAt ?? null } : home;
  } catch {
    // No storage connected yet, or it is unreachable: show the home city.
    return home;
  }
}

export async function saveCity(city) {
  await put(FILE, JSON.stringify({ city, updatedAt: new Date().toISOString() }), {
    access: "private",
    allowOverwrite: true,
    contentType: "application/json",
  });
}
