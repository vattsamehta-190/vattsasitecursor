import { asset, denied, isSignedIn, readSeed } from "@/lib/closet";

export async function GET(_request, { params }) {
  if (!(await isSignedIn())) return denied();
  const { file } = await params;
  if (file === "closet3d.js") {
    return new Response(await asset(file), {
      headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "private, no-cache" },
    });
  }
  const { photos } = await readSeed();
  if (!Object.hasOwn(photos, file)) return new Response(null, { status: 404 });
  return new Response(Buffer.from(photos[file], "base64"), {
    headers: { "content-type": "image/jpeg", "cache-control": "private, max-age=86400" },
  });
}
