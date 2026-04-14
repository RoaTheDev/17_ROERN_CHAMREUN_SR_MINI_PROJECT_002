'use server'
import {auth} from "@/lib/auth";
import {signOutAction} from "@actions/authAction";


const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'localhost:3000';
const request = async (endpoint, options = {}) => {
    const url = `${BASE_URL}/${endpoint}`;
    console.log("Full Request URL:", url);

    const session = await auth().catch(() => null);
    const token = session?.user?.token ?? null;

    const headers = new Headers({
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...options.headers,
    });
    console.log('This is the token', token)
    if (token) {
        headers.set("Authorization", `Bearer ${token}`);
    }

    const response = await fetch(url, {
        ...options,
        headers,
    });

    if (response.status === 204) return null;
    const body = await response.json().catch(() => ({}));

    if (!response.ok) {

        const message =
            body.detail ||
            body.message ||
            body.title || "Something went wrong";
        const error = new Error(message);
        error.status = response.status;
        error.data = body;

        throw error;
    }
    return body.payload ?? null;
};

export const get = async (endpoint) => await request(endpoint, {method: 'GET'})
export const post = async (endpoint, body) => await request(endpoint, {method: 'POST', body: JSON.stringify(body)})
export const put = async (endpoint, body) => await request(endpoint, {method: 'PUT', body: JSON.stringify(body)})
export const patch = async (endpoint, body) => await request(endpoint, {method: 'PATCH', body: JSON.stringify(body)})
export const del = async (endpoint) => await request(endpoint, {method: 'DELETE'})