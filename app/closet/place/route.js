import { denied, isSignedIn } from "@/lib/closet";

// Vercel adds the visitor's rough location to each request. The browser uses it to ask for
// the weather itself; nothing is stored.
export async function GET(request) {
  if (!(await isSignedIn())) return denied();
  const read = (name) => request.headers.get(`x-vercel-ip-${name}`);
  const lat = Number.parseFloat(read("latitude"));
  const lon = Number.parseFloat(read("longitude"));
  const headers = { "cache-control": "private, no-store" };
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    return Response.json({ error: "No location" }, { status: 503, headers });
  }
  let place = "your area";
  try {
    place = decodeURIComponent(read("city") ?? "") || place;
  } catch {}
  return Response.json({ lat, lon, place }, { headers });
}
