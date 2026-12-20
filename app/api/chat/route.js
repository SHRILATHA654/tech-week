
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import {
  HumanMessage,
  AIMessage,
  SystemMessage,
} from "@langchain/core/messages";

export async function POST(request) {
  try {
    const { messages } = await request.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return Response.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    const model = new ChatGoogleGenerativeAI({
      model: "gemini-3.5-flash-lite",
      temperature: 0.4,
      maxOutputTokens: 1024,
    });

    const chatMessages = [
      new SystemMessage(
        `You are CyberNova AI, a helpful online scam and cybersecurity safety assistant.
        Help users understand phishing, fake links, OTP fraud, banking scams,
        suspicious messages, and online safety.
        Give simple, clear and practical advice.
        Never ask users to share passwords, OTPs, PINs or bank details.
        If a message or link seems suspicious, explain the warning signs.
        Do not claim that a link is safe unless it has actually been verified.`
      ),
      ...messages.map((msg) =>
        msg.role === "assistant"
          ? new AIMessage(msg.content)
          : new HumanMessage(msg.content)
      ),
    ];

    const response = await model.invoke(chatMessages);

    return Response.json({
      reply: response.content,
    });
  } catch (error) {
    console.error("Chatbot error:", error);

    return Response.json(
      { error: "Sorry, the chatbot could not respond. Please try again." },
      { status: 500 }
    );
  }
}
