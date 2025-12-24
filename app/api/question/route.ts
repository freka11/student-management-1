import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "daily.json");

export async function GET() {
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
  return NextResponse.json({ content: data.question });
}

export async function POST(req: Request) {
  const body = await req.json();
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

  data.question = body.content;

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  return NextResponse.json({ success: true });
}
