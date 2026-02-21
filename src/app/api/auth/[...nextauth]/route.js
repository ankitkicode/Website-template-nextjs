import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export const authOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email", placeholder: "admin@example.com" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Missing credentials");
                }

                await dbConnect();
                let user = await User.findOne({ email: credentials.email });

                // Auto-create admin if it doesn't exist (FOR DEMO/STARTER PURPOSES ONLY)
                // In a real production environment, you should remove this 
                // and create the first user via database seeding or CLI.
                if (!user && credentials.email === "admin@example.com" && credentials.password === "password123") {
                    const hashedPassword = await bcrypt.hash(credentials.password, 10);
                    user = await User.create({
                        name: "Admin",
                        email: credentials.email,
                        password: hashedPassword,
                        role: "admin"
                    });
                }

                if (!user) throw new Error("Invalid User");

                const isValidPassword = await bcrypt.compare(credentials.password, user.password);
                if (!isValidPassword) throw new Error("Invalid password");

                return {
                    id: user._id.toString(),
                    name: user.name,
                    email: user.email,
                    role: user.role
                };
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = user.role;
                token.id = user.id;
            }
            return token;
        },
        async session({ session, token }) {
            if (token) {
                session.user.role = token.role;
                session.user.id = token.id;
            }
            return session;
        }
    },
    session: { strategy: "jwt" },
    pages: {
        signIn: "/login",
    },
    secret: process.env.NEXTAUTH_SECRET || "fallback_secret_for_development_only_12345",
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
