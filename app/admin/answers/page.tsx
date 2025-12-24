import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]/route";
import fs from "fs";
import path from "path";
import AnswerRow from "./AnswersRow";

export default async function AdminAnswersPage() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "admin") {
    return <p className="p-6 text-red-600">Access denied</p>;
  }

  const filePath = path.join(process.cwd(), "data", "answers.json");
  const answers = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const entries = Object.entries(answers);

  return (
    <main className="p-6">
      <h1 className="mb-6 text-3xl font-bold">All Student Answers</h1>

      {entries.length === 0 && (
        <p className="text-gray-600">No answers yet.</p>
      )}

      <div className="space-y-4">
        {entries.map(([userId, answer]: [string, any]) => (
          <AnswerRow
            key={userId}
            userId={userId}
            answer={answer}
          />
        ))}
      </div>
    </main>
  );
}
