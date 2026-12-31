import { denied, isSignedIn } from "@/lib/closet";
import { roughLocation, weatherAt } from "@/lib/weather";

const headers = { "cache-control": "private, no-store" };

export async function GET(request) {
  if (!(await isSignedIn())) return denied();
  const query = new URL(request.url).searchParams;
  const lat = Number.parseFloat(query.get("lat"));
  const lon = Number.parseFloat(query.get("lon"));
  const isExact = Math.abs(lat) <= 90 && Math.abs(lon) <= 180;
  const spot = isExact ? { lat, lon, place: "your location" } : roughLocation(request.headers);
  try {
    if (!spot) throw new Error("No location");
    return Response.json(await weatherAt(spot.lat, spot.lon, spot.place), { headers });
  } catch {
    return Response.json({ error: "Weather can’t be reached" }, { status: 503, headers });
  }
}
