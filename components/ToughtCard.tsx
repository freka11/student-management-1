export default function ThoughtCard({ content }: { content: string }) {
  return (
    <section className="mb-6 rounded-lg p-6 bg-violet-400 text-white italic transition-transform hover:scale-105 cursor-default"
      style={{ fontFamily: "var(--font-edu-cursive)" }}>
      <h2 className="mb-3 text-2xl font-medium underline"
      >
        Thought of the Day
      </h2>


      <p className="text-4xl leading-loose hover:bg-violet-500 rounded-xl p-2  transition-transform hover:scale-105 m-2 ">
        {content || "No thought yet "}
      </p>
    </section>
  );
}
