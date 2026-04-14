'use server'

import {createCategoryService, deleteCategoryService, updateCategoryService} from "@/services/categoryService";

export async function createCategoryAction(body) {
    return await createCategoryService(body);
}

export async function updateCategoryAction(categoryId, body) {
    return await updateCategoryService(categoryId, body);
}

export async function deleteCategoryAction(categoryId) {
    return await deleteCategoryService(categoryId);
}