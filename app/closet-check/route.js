import { get } from "@vercel/blob";
import { POST } from "@/app/closet/login/route";
import { isConfigured } from "@/lib/closet";

export const dynamic = "force-dynamic";

// Preview only. Reports yes/no answers and counts, never the password or closet contents.
export async function GET(request) {
  const host = request.headers.get("host");
  const secret = process.env.CLOSET_PASSWORD ?? "";
  const out = { configured: isConfigured(), secretHasStrayWhitespace: secret !== secret.trim() };
  const file = await get("closet/attempts.json", { access: "private", useCache: false }).catch((e) => ({ problem: e.name }));
  const tries = file?.stream ? await new Response(file.stream).json() : null;
  out.tries = tries
    ? { count: tries.length, people: new Set(tries.map((t) => t.who)).size, minutesAgo: tries.map((t) => Math.round((Date.now() - t.at) / 6e4)) }
    : (file?.problem ?? "none recorded");
  const send = async (headers) => {
    const body = new URLSearchParams({ password: secret });
    const answer = await POST(
      new Request(`https://${host}/closet/login`, { method: "POST", body, headers: { host, "x-forwarded-for": "selftest", ...headers } }),
    );
    return { status: answer.status, to: answer.headers.get("location"), cookie: Boolean(answer.headers.get("set-cookie")) };
  };
  for (const [name, headers] of [
    ["normal", { origin: `https://${host}` }],
    ["noOrigin", {}],
    ["nullOrigin", { origin: "null" }],
  ]) {
    out[name] = await send(headers).catch((e) => `${e.name}: ${e.message}`.slice(0, 120));
  }
  return Response.json(out);
}
