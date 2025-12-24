import ThoughtCard from "@/components/ToughtCard";
import QuestionCard from "@/components/QuestionCard";
import AnswerForm from "@/components/AnswerForm";
import { headers } from "next/headers";

async function getBaseUrl() {
  const h = await headers(); 
  const host = h.get("host");

  if (!host) {
    throw new Error("Host not found");
  }

  const protocol =
    process.env.NODE_ENV === "development" ? "http" : "https";

  return `${protocol}://${host}`;
}

async function getThought() {
  const baseUrl = await getBaseUrl();
  const res = await fetch(`${baseUrl}/api/tought`, {
    cache: "no-store",
  });

  if (!res.ok) {
    return { content: "" };
  }

  return res.json();
}

async function getQuestion() {
  const baseUrl = await getBaseUrl();
  const res = await fetch(`${baseUrl}/api/question`, {
    cache: "no-store",
  });

  if (!res.ok) {
    return { content: "" };
  }

  return res.json();
}

export default async function DashboardPage() {
  const thought = await getThought();
  const question = await getQuestion();

  return (
<main className="min-h-screen bg-gray-100">  
<h1 className="mb-6 pt-6 pl-4 pb-4 text-4xl font-bold tracking-tight text-white bg-purple-400 
drop-shadow-[0_0_10px_rgba(196,181,253,0.75)]">
  Today’s Dashboard
</h1>



    <div className="mx-auto max-w-4xl p-6">



      <ThoughtCard content={thought.content} />

      <div className="mt-24 bg-blue-400 rounded-lg hover:scale-105 p-6 transition-transform ">
        <QuestionCard content={question.content} />
        <AnswerForm />
      </div>
      </div>
    </main>
  );
}
