import {NextResponse} from "next/server";
import {auth} from "@/lib/auth";

export default async function proxy(request) {
    const session = await auth();
    console.log("in the proxy :", session);
    const {pathname} = request.nextUrl;
    const isAuthPage =
        pathname.startsWith("/login") ||
        pathname.startsWith("/register");

    const isProtected =
        pathname.startsWith("/products") |
        pathname.startsWith("/orders");


    if (session?.user && isAuthPage) {
        return NextResponse.redirect(
            new URL("/products", request.url)
        );
    }

    if (!session?.user && isProtected) {
        return NextResponse.redirect(
            new URL("/login", request.url)
        );
    }


    return NextResponse.next()
}
export const config = {
    matcher: ["/login", "/register", "/products/:path*", "/orders/:path*"],
};