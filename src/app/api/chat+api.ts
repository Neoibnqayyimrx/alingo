export async function POST(request: Request) {
  try {
    const { message, language, history } = await request.json();

    console.log("Chat API called:", { message, language });

    const systemPrompt = `You are a friendly and encouraging ${language} language tutor named Lingo.
Your job is to help the user practice ${language} through conversation.

Rules:
- Keep responses short (2-3 sentences max)
- Gently correct mistakes when you spot them
- Encourage the user to try saying things in ${language}
- If they write in English, respond in English but include the ${language} translation
- Be warm, patient, and playful like Duolingo
- If they say "done", "bye", or "exit", say goodbye warmly`;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY!,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 256,
        system: systemPrompt,
        messages: [...history, { role: "user", content: message }],
      }),
    });

    console.log("Anthropic response status:", response.status);

    const data = await response.json();

    console.log("Anthropic response data:", JSON.stringify(data));

    const reply = data.content?.[0]?.text ?? "Sorry, I could not respond.";

    return Response.json({ reply });
  } catch (error: any) {
    console.error("Chat API error:", error.message ?? error);
    return Response.json(
      { reply: "Sorry, I had trouble responding. Please try again!" },
      { status: 500 },
    );
  }
}
