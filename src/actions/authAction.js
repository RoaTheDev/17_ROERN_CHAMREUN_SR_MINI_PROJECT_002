'use server'

import {isRedirectError} from "next/dist/client/components/redirect-error";
import {signIn, signOut} from "@/lib/auth";

export async function loginAction(credentials) {
    const {email, password} = credentials;
    try {
        const res = await signIn("credentials", {
            email, password, redirectTo: "/products"
        });
        if (res?.error) throw new Error("Unauthorized");
        return res;
    } catch (err) {
        if (isRedirectError(err)) throw err;
        throw new Error("Invalid email or password.");
    }
}


export async function signOutAction() {
    await signOut({ redirectTo: "/login" });
}