'use server'
import {
    createProductService,
    deleteProductService,
    rateProductService,
    updateProductService
} from "@/services/productService";

export async function createProductAction(body) {
    return await createProductService(body);
}

export async function updateProductAction(productId, body) {
    return await updateProductService(productId, body);
}

export async function deleteProductAction(productId) {
    return await deleteProductService(productId);
}

export async function rateProductAction(productId, star) {
    return await rateProductService(productId, star);
}