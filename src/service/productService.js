'use server'

import {del, get, patch, post, put} from "@/lib/apiClient";

export async function getAllProductsService() {
    return await get(`api/v1/products`);
}

export async function getProductService(productId) {
    return await get(`api/v1/products/${productId}`);
}

export async function createProductService(body) {
    return await post(`api/v1/products`, body);
}

export async function updateProductService(productId, body) {
    return await put(`api/v1/products/${productId}`, body);
}

export async function deleteProductService(productId) {
    return await del(`api/v1/products/${productId}`);
}

export async function rateProductService(productId, star) {
    return await patch(`api/v1/products/${productId}/rating?star=${star}`);
}

export async function getTopSellingProductsService(limit = 10) {
    return await get(`api/v1/products/top-selling?limit=${limit}`);
}