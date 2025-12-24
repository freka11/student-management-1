 export type Role = "admin" | "user";

export function getCurrentRole(): Role {
  if (typeof window === "undefined") return "user";
  return (localStorage.getItem("role") as Role) || "user";
}
