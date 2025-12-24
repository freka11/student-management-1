"use client";

type AnswerRowProps = {
  userId: string;
  answer: any;
};

export default function AnswerRow({ userId, answer }: AnswerRowProps) {
  async function markCorrect() {
    await fetch("/api/admin/answers/mark", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        status: "correct",
        feedback: "Correct answer",
      }),
    });

    location.reload();
  }

  async function markWrong() {
    const correctAnswer = prompt("Enter correct answer");
    if (!correctAnswer) return;

    await fetch("/api/admin/answers/mark", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        status: "wrong",
        feedback: correctAnswer,
      }),
    });

    location.reload();
  }

  return (
    <div className="rounded-lg border p-4 space-y-3 shadow-sm">
      <p className="text-sm text-gray-500">
        User ID: <span className="font-mono">{userId}</span>
      </p>

      <p className="text-lg">{answer.content}</p>

      <div className="flex gap-3">
        <button
          onClick={markCorrect}
          className="rounded bg-green-500 px-3 py-1 text-white"
        >
          Correct
        </button>

        <button
          onClick={markWrong}
          className="rounded bg-red-500 px-3 py-1 text-white"
        >
          Wrong
        </button>
      </div>

      {answer.status && (
        <p className="text-sm italic text-gray-600">
          Status: {answer.status}
        </p>
      )}
    </div>
  );
}
