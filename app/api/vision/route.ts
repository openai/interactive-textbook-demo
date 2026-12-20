import { streamChat } from "@/lib/chat";

export async function POST(request: Request) {
  const { image64 } = await request.json();
  if (typeof image64 !== "string" || !image64.trim()) {
    return new Response("An image is required.", { status: 422 });
  }

  return streamChat("Describe this image for me.", image64);
}
