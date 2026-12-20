import { streamChat } from "@/lib/chat";

export async function POST(request: Request) {
  const req = await request.json();

  const { language, text } = req;
  
  const prompt = `Translate the following text into ${language}:`

  return streamChat(`${prompt}\n${text}`);
}
