"use client";

import { useState } from "react";
import { useEffect } from "react";



export default function AnswerForm() {
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  
useEffect(() => {
  async function loadAnswer() {
    const res = await fetch("/api/answer");
     if (!res.ok) return;
    const data = await res.json();

    if (data?.content) {
      setAnswer(data.content);
      setSubmitted(true);
     
    }
    
  }

  loadAnswer();
}, []);

  async function submitAnswer() {
    const res = await fetch("/api/answer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: answer }),
    });

    if (res.ok) {
      setSubmitted(true);
      setStatus("Answer submitted!");

      setTimeout(() => {
        setStatus("");
      }, 3000);
    } else {
      setStatus("Failed to submit");
    }
  }

  function editAnswer() {
    setSubmitted(false);
    
  }

  return (
    <section
      className="rounded-lg bg-blue-400 p-6 text-white transition-transform hover:scale-105"
      style={{ fontFamily: "var(--font-edu-cursive)" }}
    >
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-white">
    Your Answer
  </h3>
  
    {submitted && feedback && (
  <div
    className={`mt-4 rounded-lg p-4 ${
      status === "correct"
        ? "bg-green-100 text-green-700"
        : "bg-red-100 text-red-700"
    }`}
  >
    {status === "correct"
      ? "✅ Correct Answer"
      : `❌ Correct Answer: ${feedback}`}
  </div>
)}
      

      {!submitted && (
        <>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            rows={4}
            className="w-full resize-none rounded-2xl text-2xl p-2 text-white focus:bg-blue-300  transition-transform hover:bg-blue-500 placeholder-white/70 border-none outline-none active:scale-95
             "
            placeholder="Write your answer here..."
          />

          <button
            onClick={submitAnswer}
            disabled={!answer.trim()}
            className="mt-3 cursor-pointer rounded-md bg-blue-500 px-4 py-2 font-bold transition-transform hover:bg-blue-700 hover:scale-105 active:scale-80 disabled:opacity-50"
          >
            Submit
          </button>
        </>
      )}

      {submitted && (
<div className="rounded-lg bg-blue-400 p-6 text-white transition-transform  ">


  <p className="text-2xl leading-relaxed text-white mb-4 p-2 hover:scale-105  hover:bg-blue-500 rounded-2xl transition-transform cursor-pointer"
  onClick={editAnswer}>
    {answer}
  </p>



          <button
          onClick={editAnswer}
            className="rounded-md px-4 py-2 bg-blue-500 text-white cursor-pointer transition-transform active:scale-80  hover:bg-blue-700 hover:scale-105 font-bold "
          >
            Edit Answer
          </button>
        </div>
      )}

      {status && (
        <p className="mt-2 text-sm text-gray-700">
          {status}
        </p>
      )}



    </section>
  );
}
