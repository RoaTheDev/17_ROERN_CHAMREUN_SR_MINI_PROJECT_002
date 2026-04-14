import { auth } from "@/lib/auth";
import NavbarClient from "./ClientNavbarComponent";

export default async function NavbarComponent() {
    const session = await auth();
    const initial = session?.user?.email?.charAt(0).toUpperCase() ?? null;
    return <NavbarClient initial={initial} />;
}