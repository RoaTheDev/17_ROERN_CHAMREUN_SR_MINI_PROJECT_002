import NextAuth from "next-auth";
import Credentials from 'next-auth/providers/credentials'
import {loginService} from "@/service/authService";

export const { auth, handlers, signIn, signOut } = NextAuth({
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
    provider: [
        Credentials({
            credentials: {
                email: {},
                password: {}
            },
            authorize: async (credentials) => {
                const payload = await (await loginService(credentials)).json();

                if (payload.error === 'unauthorized') {
                    throw new Error("User does not exist")
                }
                return payload.payload;

            }
        })
    ],

})