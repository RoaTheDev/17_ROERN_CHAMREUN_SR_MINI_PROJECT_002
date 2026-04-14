import NextAuth from "next-auth";
import Credentials from 'next-auth/providers/credentials'
import {loginService} from "@/services/authService";

export const {auth, handlers, signIn, signOut} = NextAuth({
    secret: process.env.BETTER_AUTH_SECRET,
    session: {
        strategy: "jwt"
    },
    pages: {
        signIn: '/login'
    },
    callbacks: {
        jwt: async ({token, user}) => {
            if (user) token.user = user;
            return token;
        },
        session: async ({session, token}) => {
            if (token && token.user) {
                session.user = token.user
            }
            return session
        }
    },
    providers: [
        Credentials({
            credentials: {
                email: {},
                password: {}
            },
            authorize: async (credentials) => {
                try {
                    const data = await loginService(credentials);
                    if (!data) return null;
                    return {
                        ...data,
                        email: credentials.email
                    };
                } catch (error) {
                    console.error("LOGIN ERROR:", error);
                    return null;
                }
            }
        })
    ],
})