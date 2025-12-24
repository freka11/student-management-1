import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

const filePath = path.join(process.cwd(), "data", "answers.json");

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const answers = JSON.parse(fs.readFileSync(filePath, "utf8"));

  // ✅ RETURN FULL OBJECT (INCLUDING status + feedback)
  return NextResponse.json(
    answers[session.user.id] ?? null
  );
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const answers = JSON.parse(fs.readFileSync(filePath, "utf8"));

  answers[session.user.id] = {
    ...answers[session.user.id], // preserve status + feedback
    content: body.content,
    date: new Date().toDateString(),
    timestamp: Date.now(),
  };

  fs.writeFileSync(filePath, JSON.stringify(answers, null, 2));

  return NextResponse.json({ success: true });
}
