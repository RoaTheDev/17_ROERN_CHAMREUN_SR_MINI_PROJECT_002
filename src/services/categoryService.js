'use server'

import {del, get, post, put} from "@/lib/apiClient";

export async function getAllCategoriesService() {
    return await get(`categories`);
}

export async function getCategoryService(categoryId) {
    return await get(`categories/${categoryId}`);
}

export async function createCategoryService(body) {
    return await post(`categories`, body);
}

export async function updateCategoryService(categoryId, body) {
    return await put(`categories/${categoryId}`, body);
}

export async function deleteCategoryService(categoryId) {
    return await del(`categories/${categoryId}`);
}

export async function getProductsByCategoryService(categoryId) {
    return await get(`categories/${categoryId}/products`);
}