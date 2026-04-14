"use client";

import Image from "next/image";
import Link from "next/link";
import {useState} from "react";
import {PackageCheck} from "lucide-react";
import {Button} from "@heroui/react";
import {useCartStore} from "@/store/cartStore";
import {createOrderAction} from "@actions/orderAction";

export default function CartClient() {
    const { cartItems, increase, decrease, remove, clear } = useCartStore();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(null);

    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    async function handleCheckout() {
        if (cartItems.length === 0) return;
        setLoading(true);
        setError(null);
        try {
            await createOrderAction({
                orderDetailRequests: cartItems.map((item) => ({
                    productId: item.productId,
                    orderQty: item.quantity,
                })),
            });
            clear();
            setSuccess(true);
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    if (success) {
        return (
            <div className="max-w-3xl mx-auto px-4 py-24 text-center">
                <PackageCheck className="mx-auto text-lime-500" size={48} />
                <h1 className="text-2xl font-semibold text-gray-900 mt-4">Order placed!</h1>
                <p className="text-gray-500 mt-2">Your order was sent successfully.</p>
                <Link href="/products" className="inline-flex mt-8 px-8 py-3 bg-lime-400 rounded-full text-sm font-semibold text-gray-900">
                    Continue shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="w-[80%] mx-auto px-4 py-12 lg:py-16">
            <h1 className="text-3xl font-semibold text-gray-900">Your cart</h1>
            <p className="text-sm text-gray-500 mt-1">
                Cart is stored in memory for this visit — refreshing the page clears it.
            </p>

            <p className="text-sm font-medium text-gray-700 mt-6">
                {cartItems.length === 0
                    ? "No products in cart"
                    : `${cartItems.length} product${cartItems.length > 1 ? "s" : ""} in cart`}
            </p>

            {cartItems.length === 0 && (
                <div className="mt-6 bg-white border border-gray-100 rounded-2xl py-16 flex flex-col items-center gap-4 text-center shadow-sm">
                    <h3 className="text-lg font-medium text-gray-900">Your cart is empty</h3>
                    <p className="text-base font-medium text-gray-500">Open a product, set quantity, then tap &quot;Add to card&quot;</p>
                    <Link href="/products" className="inline-flex mt-2 px-8 py-3 bg-gray-800 rounded-full text-sm font-semibold text-white">
                        Shop Products
                    </Link>
                </div>
            )}

            {cartItems.length > 0 && (
                <div className="mt-4 flex flex-col gap-3">
                    {cartItems.map((item) => (
                        <div key={item.productId} className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                            <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                                {item.imageUrl ? (
                                    <Image src={item.imageUrl} alt={item.name} fill sizes="80px" className="object-cover" />
                                ) : (
                                    <span className="w-full h-full flex items-center justify-center text-xs text-gray-400">
                    No image
                  </span>
                                )}
                            </div>

                            <div className="flex-1 min-w-0">
                                <p className="font-semibold text-gray-900 truncate">{item.name}</p>
                                <p className="text-sm text-gray-500 mt-1">${item.price.toFixed(2)} each</p>
                            </div>

                            <div className="flex flex-col items-end gap-2 shrink-0">
                                <div className="flex items-center gap-3 border border-gray-200 rounded-full px-3 py-1">
                                    <button onClick={() => decrease(item.productId)} className="text-lg font-medium text-gray-600 leading-none">
                                        −
                                    </button>
                                    <span className="text-sm font-semibold text-gray-900 w-5 text-center tabular-nums">
                    {item.quantity}
                  </span>
                                    <button onClick={() => increase(item.productId)} className="text-lg font-medium text-gray-600 leading-none">
                                        +
                                    </button>
                                </div>

                                <p className="text-sm font-semibold text-gray-900">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </p>

                                <button onClick={() => remove(item.productId)} className="text-xs font-medium text-red-500 hover:underline">
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}

                    <div className="bg-white border border-gray-100 rounded-2xl p-6 mt-2 shadow-sm">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-base font-semibold text-gray-900">Subtotal</p>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    Tax and shipping calculated at checkout (demo).
                                </p>
                            </div>
                            <p className="text-lg font-semibold text-gray-900 tabular-nums">
                                ${subtotal.toFixed(2)}
                            </p>
                        </div>

                        {error && <p className="text-sm text-red-500 mt-3">{error}</p>}

                        <Button
                            onPress={handleCheckout}
                            isLoading={loading}
                            className="w-full mt-5 py-3 bg-gray-900 rounded-xl text-sm font-semibold text-white"
                        >
                            Checkout
                        </Button>

                        <Button
                            onPress={clear}
                            variant="bordered"
                            className="w-full mt-3 py-3 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700"
                        >
                            Clear cart
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}