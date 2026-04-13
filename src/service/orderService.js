'use server'
import { get, post, put, del } from "@/lib/apiClient";

export async function getAllOrdersService() {
    return await get(`api/v1/orders`);
}

export async function getOrderService(orderId) {
    return await get(`api/v1/orders/${orderId}`);
}

export async function createOrderService(body) {
    return await post(`api/v1/orders`, body);
}

export async function updateOrderService(orderId, body) {
    return await put(`api/v1/orders/${orderId}`, body);
}

export async function deleteOrderService(orderId) {
    return await del(`api/v1/orders/${orderId}`);
}