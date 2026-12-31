import { get } from "@vercel/blob";
import { denied, isSignedIn } from "@/lib/closet";

export async function GET(_request, { params }) {
  if (!(await isSignedIn())) return denied();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) return new Response(null, { status: 404 });
  const file = await get(`closet/photos/${id}.jpg`, { access: "private" });
  if (!file) return new Response(null, { status: 404 });
  return new Response(file.stream, {
    headers: { "content-type": "image/jpeg", "cache-control": "private, max-age=86400" },
  });
}
