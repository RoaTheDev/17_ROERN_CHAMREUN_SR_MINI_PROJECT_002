'use server'
import {deleteCurrentUserService, updateCurrentUserService} from "@/service/userService";

export async function updateCurrentUserAction(body) {
    return await updateCurrentUserService(body);
}

export async function deleteCurrentUserAction() {
    return await deleteCurrentUserService();
}