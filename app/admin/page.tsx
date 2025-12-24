import AdminEditor from "@/components/AdminEditor";

export default function AdminPage() {
  return (
    <main>
        <h1 className="pt-6 pl-4 pb-4 text-4xl font-bold tracking-tight text-white bg-purple-400 
drop-shadow-[0_0_10px_rgba(196,181,253,0.75)]">Admin Dashboard</h1>
    <section className="min-h-screen bg-gray-100 p-6">
      <AdminEditor />
    </section>
    </main>
  );
}
