import { denied, isSignedIn, readCloset, sameSite, writeCloset } from "@/lib/closet";

const PLACE = /^(pieces|wears)\/([a-z][\w-]{0,40})$/;
const headers = { "cache-control": "private, no-store" };
const show = ({ pieces, wears }) => Response.json({ pieces, wears }, { headers });
const down = () => Response.json({ error: "Storage can’t be reached" }, { status: 503, headers });

export async function GET() {
  if (!(await isSignedIn())) return denied();
  try {
    return show(await readCloset());
  } catch {
    return down();
  }
}

export async function POST(request) {
  if (!sameSite(request) || !(await isSignedIn())) return denied();
  const text = await request.text();
  let body = null;
  try {
    body = text.length < 20000 ? JSON.parse(text) : null;
  } catch {}
  const place = PLACE.exec(body?.path ?? "");
  const writes = body?.op === "set" || body?.op === "update";
  const isRecord = body?.data && typeof body.data === "object" && !Array.isArray(body.data);
  if (!place || !(body.op === "delete" || (writes && isRecord))) {
    return Response.json({ error: "Not a change I know" }, { status: 400 });
  }
  try {
    return show(await writeCloset(body.op, place[1], place[2], body.data));
  } catch {
    return down();
  }
}
