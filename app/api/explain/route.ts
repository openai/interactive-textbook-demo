import { streamChat } from "@/lib/chat";

export async function POST(request: Request) {
  const req = await request.json();
  
  const prompt = (() => {
    switch (req.action) {
      case "eli5":
        return "Explain this to me like I'm five:";
      case "summary":
        return "Create a very short and concise summary of the following text:";
      case "poem":
        return "Make a short poem with proper formatting summarizing the following text:";
    }
  })();

  return streamChat(`${prompt}\n${req.text}`);
}
