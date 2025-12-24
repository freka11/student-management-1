"use client";

import { useState } from "react";
import { useEffect } from "react";

export default function AdminEditor() {
  const [thought, setThought] = useState("");
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function saveContent() {
    setLoading(true);
    setMessage("");

    try {
      // Save Thought
      await fetch("/api/tought", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: thought }),
      });

      // Save Question
      await fetch("/api/question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: question }),
      });

      setMessage("Saved successfully!");
    } catch (err) {
      setMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  }
  /*
  useEffect(() => {
  async function loadData() {
    const t = await fetch("/api/tought").then(res => res.json());
    const q = await fetch("/api/question").then(res => res.json());

    setThought(t.content || "");
    setQuestion(q.content || "");
  }

  loadData();
}, []);
*/
  return (

    <section className="mx-auto max-w-4xl p-6  "
   
  
  style={{ fontFamily: "var(--font-edu-cursive)" }}
>
  {/* 🌸 Thought of the Day */}
  <div className="rounded-lg bg-violet-400 p-8 text-white italic transition-transform hover:scale-105 mb-24">
    <h2 className=" text-2xl  underline">
      Thought of the Day
    </h2>

    <textarea
      value={thought}
      onChange={(e) => setThought(e.target.value)}
      rows={1}
            onKeyDown={(e)=>{
        if(e.key==='Enter'){
          e.preventDefault();
          saveContent();
        }
      }}
      placeholder="Write thought of the day"
      className="w-full text-4xl rounded-xl hover:cursor-pointer active:scale-95 hover:bg-violet-500 bg-violet-400 focus:bg-violet-300 mt-4 p-2 resize-none leading-loose text-white placeholder-white/70 focus:outline-none  transition-transform hover:scale-105"
    />
  </div>

  {/* 🔵 Question of the Day */}
  <div className="rounded-lg bg-blue-400 p-10 text-white italic transition-transform hover:scale-105 mb-24">
    <h2 className="mb-3 text-2xl underline">
      Question of the Day
    </h2>

    <textarea
      value={question}
      onChange={(e) => setQuestion(e.target.value)}
      rows={4}
      placeholder="Write today's question..."
      className="w-full rounded-2xl hover:cursor-pointer active:scale-95 bg-blue-400 hover:bg-blue-500 focus:bg-blue-300 mt-2 resize-none p-4 text-2xl text-white hover:scale-105 placeholder-white/70 focus:outline-none transition-transform"
      onKeyDown={(e)=>{
        if(e.key==='Enter'){
          saveContent();
          e.preventDefault(); 
        }
      }}/>
  </div>

  {/* 💾 Save Button */}
  <button
    onClick={saveContent}
    disabled={loading}
    className="rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 px-8 py-3 text-xl font-bold text-white transition-transform hover:scale-105 active:scale-95 disabled:opacity-50"
  >
    {loading ? "Saving..." : "Save"}
  </button>

  {/* 📢 Status Message */}
  {message && (
    <p className="text-lg text-gray-700 italic">
      {message}
    </p>
  )}
</section>





  );
}
