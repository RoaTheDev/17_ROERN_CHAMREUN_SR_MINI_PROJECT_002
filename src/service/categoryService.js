'use server'

import {del, get, post, put} from "@/lib/apiClient";

export async function getAllCategoriesService() {
    return await get(`api/v1/categories`);
}

export async function getCategoryService(categoryId) {
    return await get(`api/v1/categories/${categoryId}`);
}

export async function createCategoryService(body) {
    return await post(`api/v1/categories`, body);
}

export async function updateCategoryService(categoryId, body) {
    return await put(`api/v1/categories/${categoryId}`, body);
}

export async function deleteCategoryService(categoryId) {
    return await del(`api/v1/categories/${categoryId}`);
}

export async function getProductsByCategoryService(categoryId) {
    return await get(`api/v1/categories/${categoryId}/products`);
}