"use client";

export default function LoginPage() {
  const setRole = (role: "admin" | "user") => {
    localStorage.setItem("role", role);
    window.location.href = "/";
  };

  return (
    <div className="flex gap-4 p-10">
      <button onClick={() => setRole("admin")}>Login as Admin</button>
      <button onClick={() => setRole("user")}>Login as User</button>
    </div>
  );
}
