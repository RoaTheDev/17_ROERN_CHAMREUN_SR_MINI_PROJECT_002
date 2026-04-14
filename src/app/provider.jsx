"use client";

import {HeroUIProvider, ToastProvider} from "@heroui/react";
import React from "react";
import {SessionProvider} from "next-auth/react";

export default function Provider({children}) {
    return <HeroUIProvider>
        <SessionProvider refetchOnWindowFocus={true}>
            <ToastProvider placement="top-right"/>
            {children}</SessionProvider>
    </HeroUIProvider>;
}
