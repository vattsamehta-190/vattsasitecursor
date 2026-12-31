import { createHash, timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { cleanCity, saveCity } from "@/lib/location";

const digest = (text) => createHash("sha256").update(text).digest();

function isAllowed(request) {
  const key = process.env.LOCATION_KEY;
  const sent = request.headers.get("authorization") ?? "";
  return Boolean(key) && timingSafeEqual(digest(sent), digest(`Bearer ${key}`));
}

// The iPhone Shortcut posts { "city": "San Diego" } here. City only, never coordinates.
export async function POST(request) {
  if (!isAllowed(request)) return Response.json({ error: "Not allowed" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const city = cleanCity(body?.city);
  if (!city) return Response.json({ error: "Send a city name" }, { status: 400 });

  try {
    await saveCity(city);
  } catch {
    return Response.json({ error: "Could not save. Is Blob storage connected?" }, { status: 503 });
  }
  revalidatePath("/");
  return Response.json({ city });
}
