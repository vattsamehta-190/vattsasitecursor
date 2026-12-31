// Current weather from Open-Meteo (free for personal use, no key). Coordinates are rounded
// to about a kilometre before they leave this server, and nothing is stored.

const WORDS = [
  [[0], "clear"],
  [[1, 2], "partly cloudy"],
  [[3], "cloudy"],
  [[45, 48], "foggy"],
  [[51, 53, 55, 56, 57], "drizzly"],
  [[61, 63, 65, 66, 67, 80, 81, 82], "rainy"],
  [[71, 73, 75, 77, 85, 86], "snowy"],
  [[95, 96, 99], "stormy"],
];

export async function weatherAt(lat, lon, place) {
  const query = new URLSearchParams({
    latitude: lat.toFixed(2),
    longitude: lon.toFixed(2),
    current: "temperature_2m,apparent_temperature,weather_code",
    daily: "temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    temperature_unit: "fahrenheit",
    timezone: "auto",
    forecast_days: "1",
  });
  const answer = await fetch(`https://api.open-meteo.com/v1/forecast?${query}`, {
    signal: AbortSignal.timeout(6000),
    next: { revalidate: 900 },
  });
  if (!answer.ok) throw new Error(`Weather answered ${answer.status}`);
  const { current, daily } = await answer.json();
  const weather = {
    place,
    now: current.temperature_2m,
    feels: current.apparent_temperature,
    high: daily.temperature_2m_max[0],
    low: daily.temperature_2m_min[0],
    rain: daily.precipitation_probability_max[0] ?? 0,
    words: WORDS.find(([codes]) => codes.includes(current.weather_code))?.[1] ?? "mixed",
  };
  if (![weather.now, weather.feels, weather.high, weather.low].every(Number.isFinite)) {
    throw new Error("Weather came back incomplete");
  }
  return weather;
}

// Vercel adds the visitor's rough location to each request.
export function roughLocation(headers) {
  const lat = Number.parseFloat(headers.get("x-vercel-ip-latitude"));
  const lon = Number.parseFloat(headers.get("x-vercel-ip-longitude"));
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  let place = "your area";
  try {
    place = decodeURIComponent(headers.get("x-vercel-ip-city") ?? "") || place;
  } catch {}
  return { lat, lon, place };
}
