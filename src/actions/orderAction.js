'use server'
import {createOrderService, deleteOrderService, updateOrderService} from "@/services/orderService";

export async function createOrderAction(body) {
    return await createOrderService(body);
}

export async function updateOrderAction(orderId, body) {
    return await updateOrderService(orderId, body);
}

export async function deleteOrderAction(orderId) {
    return await deleteOrderService(orderId);
}