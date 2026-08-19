import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || "",
});

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json(
        { error: "Prompt is required." },
        { status: 400 }
      );
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        {
          fallback: true,
          component: `<button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400" aria-label="${prompt}">Fallback: ${prompt}</button>`,
          message: "API key missing. Rendered safe fallback component.",
        },
        { status: 200 }
      );
    }

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "You are an accessible UI component generator. Return raw HTML/Tailwind snippet only, with valid WCAG ARIA attributes.",
        },
        {
          role: "user",
          content: `Generate an accessible UI element for: ${prompt}`,
        },
      ],
      model: "llama-3.3-70b-versatile",
    });

    const output = completion.choices[0]?.message?.content || "";

    return NextResponse.json({
      fallback: false,
      component: output,
    });
  } catch (error) {
    return NextResponse.json(
      {
        fallback: true,
        component: `<div class="p-4 border border-red-300 bg-red-50 text-red-800 rounded-md" role="alert">Unable to process request right now.</div>`,
        message: "Service error. Rendered fallback state.",
      },
      { status: 200 }
    );
  }
}