'use server'
import { get, post, put, del } from "@/lib/apiClient";

export async function getAllOrdersService() {
    return await get(`orders`);
}

export async function getOrderService(orderId) {
    return await get(`orders/${orderId}`);
}

export async function createOrderService(body) {
    return await post(`orders`, body);
}

export async function updateOrderService(orderId, body) {
    return await put(`orders/${orderId}`, body);
}

export async function deleteOrderService(orderId) {
    return await del(`orders/${orderId}`);
}