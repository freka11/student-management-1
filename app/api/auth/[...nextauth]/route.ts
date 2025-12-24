import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import fs from "fs";
import path from "path";

const usersPath = path.join(process.cwd(), "data", "users.json");

/* 👇 1. EXPORT authOptions */
export const authOptions = {
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials) return null;

        const users = JSON.parse(fs.readFileSync(usersPath, "utf8"));

        const user = users.find(
          (u: any) =>
            u.email === credentials.email &&
            u.password === credentials.password
        );

        if (!user) return null;

        return {
          id: user.id,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    /* 👇 2. STORE userId in JWT */
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
      }
      return token;
    },

    /* 👇 3. EXPOSE userId + role in session */
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
  },
};

/* 👇 4. USE authOptions */
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
