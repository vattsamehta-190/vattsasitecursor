import { del, get, put } from "@vercel/blob";
import { isConfigured, passwordMatches, readSeed } from "@/lib/closet";
export const dynamic = "force-dynamic";
export async function GET() {
  const out = { configured: isConfigured(), wrongRefused: !passwordMatches("nope") };
  const step = async (name, run) => { try { out[name] = await run(); } catch (e) { out[name] = `${e.name}: ${e.message}`.slice(0, 200); } };
  const f = "closet/selftest.json";
  await step("seed", async () => { const s = await readSeed(); return [Object.keys(s.pieces).length, Object.keys(s.photos).length]; });
  await step("missingIsNull", async () => (await get("closet/never.json", { access: "private", useCache: false })) === null);
  await step("create", async () => Boolean(await put(f, "1", { access: "private", allowOverwrite: false, contentType: "application/json" })));
  let etag;
  await step("read", async () => { const g = await get(f, { access: "private", useCache: false }); etag = g.blob.etag; return (await new Response(g.stream).text()) + " " + typeof etag; });
  await step("replace", async () => Boolean(await put(f, "2", { access: "private", allowOverwrite: true, ifMatch: etag, contentType: "application/json" })));
  await step("staleRefused", async () => { try { await put(f, "3", { access: "private", allowOverwrite: true, ifMatch: etag, contentType: "application/json" }); return false; } catch (e) { return e.constructor.name; } });
  await step("fresh", async () => new Response((await get(f, { access: "private", useCache: false })).stream).text());
  await step("cleanup", async () => { await del(f); return true; });
  return Response.json(out);
}
