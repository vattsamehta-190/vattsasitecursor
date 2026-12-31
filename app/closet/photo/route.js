import { randomUUID } from "node:crypto";
import { put } from "@vercel/blob";
import { denied, isSignedIn, sameSite } from "@/lib/closet";

export async function POST(request) {
  if (!sameSite(request) || !(await isSignedIn())) return denied();
  const photo = Buffer.from(await request.arrayBuffer());
  const isJpeg = photo[0] === 0xff && photo[1] === 0xd8 && photo[2] === 0xff;
  if (!isJpeg || photo.length > 4e6) return Response.json({ error: "Send a JPEG under 4 MB" }, { status: 400 });
  const id = randomUUID();
  try {
    await put(`closet/photos/${id}.jpg`, photo, { access: "private", contentType: "image/jpeg" });
  } catch {
    return Response.json({ error: "Could not save the photo" }, { status: 503 });
  }
  return Response.json({ id });
}
