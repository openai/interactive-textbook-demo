import { OpenAIStream, StreamingTextResponse } from "ai";
import OpenAI from "openai";

const guidance =
  "Set OPENAI_CHAT_MODEL to a Chat Completions model your API key can use. " +
  "Image descriptions require image input. See https://developers.openai.com/api/docs/deprecations#migration-guidance";

export async function streamChat(prompt: string, image64?: string) {
  const model = process.env.OPENAI_CHAT_MODEL?.trim();
  if (!model) return new Response(guidance, { status: 400 });

  const message: OpenAI.ChatCompletionMessageParam = { role: "user", content: prompt };
  if (image64) {
    // @ts-expect-error The pinned SDK predates Chat Completions image inputs.
    message.content = [
      { type: "text", text: prompt },
      { type: "image_url", image_url: { url: `data:image/jpeg;base64,${image64}` } },
    ];
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  try {
    const completion = await openai.chat.completions.create({
      messages: [message],
      model,
      stream: true,
      ...(image64 ? { max_completion_tokens: 500 } : {}),
    });
    return new StreamingTextResponse(OpenAIStream(completion));
  } catch (error) {
    if (error instanceof OpenAI.APIError) {
      if (error.status === 404) return new Response(guidance, { status: 404 });
      if (error.status === 403) {
        if (error.code === "model_not_found") {
          return Response.json({ code: error.code, message: guidance }, { status: 403 });
        }
        return new Response("Chat request denied.", { status: 403 });
      }
    }
    throw error;
  }
}
