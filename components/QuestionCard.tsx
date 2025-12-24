export default function QuestionCard({ content }: { content: string }) {
  return (
    <section className="bg-blue-400 text-white  rounded-lg italic"
    style={{ fontFamily: "var(--font-edu-cursive)" }}>
      
      <h2 className="text-3xl underline">Question of the Day</h2>
      <p className="text-2xl transition-transform hover:scale-105 mt-4 hover:bg-blue-500 rounded-2xl p-4 m-4 cursor-default">{content || "No question yet"}</p>
      
    </section>
  );
}
