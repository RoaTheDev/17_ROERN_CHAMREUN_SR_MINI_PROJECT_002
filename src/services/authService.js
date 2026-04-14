'use server'

import {post} from "@/lib/apiClient";

export async function loginService(credentials) {
    return await post(`auths/login`, credentials);
}

export async function registerService(credentials) {
    return await post(`auths/register`, credentials);
}