import { mistral } from "@ai-sdk/mistral";
import { streamText, UIMessage, convertToModelMessages } from "ai";
// Allow streaming responses up to 30 seconds
export const maxDuration = 30;
export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();
  // TODO: ajouter des validations, par exemple sur la longueur du tableau etc.

  const result = streamText({
    model: mistral("codestral-latest"),
    // conversion messages de l'UI optimisés pour l'affichage
    // vers messages pour l'API optimisés pour le transfert de données
    messages: convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
