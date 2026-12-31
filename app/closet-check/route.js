import { roughLocation, weatherAt } from "@/lib/weather";

export const dynamic = "force-dynamic";

// Preview only: is the weather service reachable, and is a rough location present?
export async function GET(request) {
  const spot = roughLocation(request.headers);
  const seen = await weatherAt(32.72, -117.16, "San Diego").catch((e) => `${e.name}: ${e.message}`);
  return Response.json({ hasRoughLocation: Boolean(spot), seen });
}
