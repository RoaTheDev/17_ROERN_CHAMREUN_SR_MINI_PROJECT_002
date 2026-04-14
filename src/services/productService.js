'use server'

import {del, get, patch, post, put} from "@/lib/apiClient";
const apiRoute = 'products'
export async function getAllProductsService() {
    return await get(`${apiRoute}`);
}

export async function getProductService(productId) {
    return await get(`${apiRoute}/${productId}`);
}

export async function createProductService(body) {
    return await post(`${apiRoute}`, body);
}

export async function updateProductService(productId, body) {
    return await put(`${apiRoute}/${productId}`, body);
}

export async function deleteProductService(productId) {
    return await del(`${apiRoute}/${productId}`);
}

export async function rateProductService(productId, star) {
    return await patch(`${apiRoute}/${productId}/rating?star=${star}`);
}

export async function getTopSellingProductsService(limit = 10) {
    return await get(`${apiRoute}/top-selling?limit=${limit}`);
}