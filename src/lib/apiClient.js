'use server'
import {auth} from "@/lib/auth";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'localhost:3000';

const request = async (endpoint, options = {}) => {
    const url = `${BASE_URL}/${endpoint}`;
    // console.log("Full Request URL:", url);

    const session = await auth();
    const token = session?.user?.token ?? null;

    const headers = {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...options.headers,
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(url, {
        ...options,
        credentials: 'include',
        headers,
    });

    if (response.status === 204) return null;
    const body = await response.json();
    if (!response.ok) {
        const error = new Error(body.detail ?? body.title ?? 'Something went wrong');
        error.status = body.status ?? response.status;
        error.title = body.title ?? 'Error';
        error.errors = body.errors ?? null;
        throw error;
    }
    return body.payload ?? null;
};

export const get = async (endpoint) => await request(endpoint, {method: 'GET'})
export const post = async (endpoint, body) => await request(endpoint, {method: 'POST', body: JSON.stringify(body)})
export const put = async (endpoint, body) => await request(endpoint, {method: 'PUT', body: JSON.stringify(body)})
export const patch = async (endpoint, body) => await request(endpoint, {method: 'PATCH', body: JSON.stringify(body)})
export const del = async (endpoint) => await request(endpoint, {method: 'DELETE'})