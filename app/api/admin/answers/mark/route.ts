import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../auth/[...nextauth]/route";

const filePath = path.join(process.cwd(), "data", "answers.json");

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { userId, status, feedback } = await req.json();

  const answers = JSON.parse(fs.readFileSync(filePath, "utf8"));

  if (!answers[userId]) {
    return NextResponse.json({ error: "Answer not found" }, { status: 404 });
  }

  answers[userId].status = status;
  answers[userId].feedback = feedback;

  fs.writeFileSync(filePath, JSON.stringify(answers, null, 2));

  return NextResponse.json({ success: true });
}
