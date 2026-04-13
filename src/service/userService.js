'use server'

import {del, get, put} from "@/lib/apiClient";

export async function getCurrentUserService() {
    return await get(`api/v1/users/me`);
}

export async function updateCurrentUserService(body) {
    return await put(`api/v1/users/me`, body);
}

export async function deleteCurrentUserService() {
    return await del(`api/v1/users/me`);
}