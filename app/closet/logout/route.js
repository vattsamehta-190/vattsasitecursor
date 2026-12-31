import { COOKIE } from "@/lib/closet";

export async function POST() {
  return new Response(null, {
    status: 303,
    headers: { location: "/closet", "set-cookie": `${COOKIE}=; Path=/closet; Max-Age=0; HttpOnly; Secure; SameSite=Lax` },
  });
}
