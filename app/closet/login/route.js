import { COOKIE, COOKIE_DAYS, mayTry, newSession, passwordMatches, sameSite } from "@/lib/closet";

const go = (note) =>
  new Response(null, { status: 303, headers: { location: note ? `/closet?note=${note}` : "/closet" } });

export async function POST(request) {
  if (!sameSite(request)) return go("reload");
  const form = await request.formData().catch(() => null);
  const sent = form?.get("password");
  try {
    if (!(await mayTry(request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown"))) return go("wait");
  } catch {
    return go("down");
  }
  if (typeof sent !== "string" || !passwordMatches(sent.trim())) return go("wrong");
  const response = go();
  response.headers.append(
    "set-cookie",
    `${COOKIE}=${newSession()}; Path=/closet; Max-Age=${COOKIE_DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`,
  );
  return response;
}
