"use client";

import {useState} from "react";
import Link from "next/link";
import {RotateCcw, ShoppingCart} from "lucide-react";
import Image from "next/image";
import {useCartStore} from "@/store/cartStore";
import {addToast, Button} from "@heroui/react";

function StarRating({star = 0}) {
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
                <svg
                    key={s}
                    className={`w-5 h-5 ${s <= star ? "text-yellow-400" : "text-gray-300"}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                >
                    <path
                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
            ))}
        </div>
    );
}

export default function ProductDetailClient({product, products}) {
    const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] ?? null);
    const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] ?? null);
    const [qty, setQty] = useState(1);
    const addToCart = useCartStore((state) => state.addToCart);

    function handleAdd() {
        addToCart({
            productId: product.productId,
            name: product.name,
            imageUrl: product.imageUrl,
            price: product.price,
        });
        addToast({
            title: "Added To Cart",
            description: `${product.name} is in your cart.`,
            color: "success",
            timeout: 3000,
        });
    }

    const originalPrice = product?.price ? (product.price * 1.14).toFixed(2) : null;

    const relatedProducts = (products ?? [])
        .filter((p) => p.productId !== product.productId)
        .slice(0, 3);

    const currentIndex = products.findIndex(
        (p) => p.productId === product.productId
    );

    const prevProduct = currentIndex > 0 ? products[currentIndex - 1] : null;
    const nextProduct =
        currentIndex < products.length - 1
            ? products[currentIndex + 1]
            : null;
    const displayProducts = [
        ...relatedProducts.slice(0, 1),
        product,
        ...relatedProducts.slice(1, 3),
    ];
    return (
        <div className="max-w-6xl mx-auto px-6 py-8">

            <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-8">
                <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
                <span>/</span>
                <Link href="/products" className="hover:text-gray-900 transition-colors">Products</Link>
                <span>/</span>
                <span className="text-gray-900 font-medium">{product?.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                <div className="flex flex-col gap-4">
                    <div
                        className="relative bg-gray-50 rounded-2xl overflow-hidden aspect-square flex items-center justify-center">
                        {product?.imageUrl ? (
                            <div className="relative w-4/5 h-4/5">
                                <Image
                                    src={product.imageUrl}
                                    alt={product.name}
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        ) : (
                            <div
                                className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                                No image available
                            </div>
                        )}
                    </div>
                    {displayProducts.length > 0 && (
                        <div className="flex gap-3">
                            {displayProducts.map((p) => {
                                const isActive = p.productId === product.productId;

                                return (
                                    <Link key={p.productId} href={`/products/${p.productId}`}>
                                        <div
                                            className={`relative w-24 h-24 rounded-xl overflow-hidden bg-gray-50 border-2 cursor-pointer flex items-center justify-center ${
                                                isActive ? "border-gray-900" : "border-transparent"
                                            }`}
                                        >
                                            <Image
                                                src={p.imageUrl}
                                                alt={p.name}
                                                fill
                                                className="object-contain p-2"
                                            />
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-6">

                    <div className="flex items-start justify-between gap-4">
                        <h1 className="text-3xl font-bold text-gray-900 leading-tight">{product?.name}</h1>
                        <StarRating star={product?.star ?? 0}/>
                    </div>

                    <div className="flex items-baseline gap-3">
                        <span className="text-3xl font-bold text-gray-900">
                            ${product?.price?.toFixed(2)}
                        </span>
                        {originalPrice && (
                            <span className="text-lg text-gray-400 line-through">${originalPrice}</span>
                        )}
                    </div>

                    {product?.colors?.length > 0 && (
                        <div>
                            <p className="text-sm font-semibold text-gray-800 mb-3">Choose a color</p>
                            <div className="flex flex-wrap gap-2">
                                {product.colors.map((color) => {
                                    const isSelected = selectedColor === color;
                                    return (
                                        <button
                                            key={color}
                                            onClick={() => setSelectedColor(color)}
                                            className={`px-4 py-2 rounded-full border text-sm font-medium transition-none ${
                                                isSelected
                                                    ? "bg-green-500 text-white border-green-500"
                                                    : "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
                                            }`}
                                        >
                                            {color}
                                        </button>
                                    );
                                })}
                            </div>
                            {selectedColor && (
                                <p className="text-xs text-gray-500 mt-2">Selected: {selectedColor}</p>
                            )}
                        </div>
                    )}

                    {product?.sizes?.length > 0 && (
                        <div>
                            <p className="text-sm font-semibold text-gray-800 mb-3">Choose a size</p>
                            <div className="flex flex-wrap gap-2">
                                {product.sizes.map((size) => {
                                    const isSelected = selectedSize === size;
                                    return (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium transition-none ${
                                                isSelected
                                                    ? "bg-blue-50 border-blue-500 text-blue-700"
                                                    : "bg-white border-gray-200 text-gray-600 hover:border-gray-400"
                                            }`}
                                        >
                                            <span
                                                className={`w-2.5 h-2.5 rounded-full border flex-shrink-0 ${
                                                    isSelected
                                                        ? "bg-blue-500 border-blue-500"
                                                        : "bg-white border-gray-300"
                                                }`}
                                            />
                                            {size}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {product?.description && (
                        <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
                    )}

                    <div className="flex items-center  gap-4">
                        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                            <button
                                onClick={() => setQty((q) => Math.max(1, q - 1))}
                                className="px-4 py-1.5 text-gray-600 hover:bg-gray-50 text-lg font-medium"
                            >
                                −
                            </button>
                            <span className="px-4 py-1.5 text-sm font-semibold text-gray-900 min-w-10 text-center">
                                {qty}
                            </span>
                            <button
                                onClick={() => setQty((q) => q + 1)}
                                className="px-4 py-1.5 text-gray-600 hover:bg-gray-50 text-lg font-medium"
                            >
                                +
                            </button>
                        </div>

                        <Button
                            onPress={handleAdd}
                            className="flex-1 flex items-center justify-center gap-2 bg-gray-900 text-white py-3.5 px-6 rounded-xl text-sm font-semibold hover:bg-gray-800">
                            <ShoppingCart size={16}/>
                            Add to cart
                        </Button>
                    </div>

                    <div className="flex items-start gap-4 border border-gray-200 rounded-2xl p-5">
                        <RotateCcw size={20} className="text-gray-500 mt-0.5 shrink-0"/>
                        <div>
                            <p className="text-sm font-semibold text-gray-900">Free 30-day returns</p>
                            <p className="text-sm text-gray-500 mt-0.5">See return policy details in cart.</p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}