import { NextResponse } from "next/server";

export async function POST(request) {
  const { text, stylePrompt } = await request.json();

  if (!text || !stylePrompt) {
    return NextResponse.json({ error: "テキストとスタイルは必須です" }, { status: 400 });
  }

  if (text.length > 2000) {
    return NextResponse.json({ error: "文章は2000文字以内にしてください" }, { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "APIキーが設定されていません" }, { status: 500 });
  }

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system: stylePrompt,
      messages: [{ role: "user", content: text }],
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    return NextResponse.json({ error: data.error?.message || "変換に失敗しました" }, { status: 500 });
  }

  const result = data.content?.map((b) => b.text || "").join("") || "";
  return NextResponse.json({ result });
}
