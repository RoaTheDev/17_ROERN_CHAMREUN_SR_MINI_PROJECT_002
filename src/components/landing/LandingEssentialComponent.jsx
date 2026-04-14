"use client";

import {useState} from "react";
import {Button} from "@heroui/react";
import ProductCardComponent from "../ProductCardComponent";

const PAGE_SIZE = 8;


export default function LandingEssentialsGrid({ allProducts, categories }) {
    const [selectedCategoryId, setSelectedCategoryId] = useState('');
    const [showAll, setShowAll] = useState(false);

    const filtered = selectedCategoryId
        ? allProducts.filter((p) => p.categoryId === selectedCategoryId)
        : allProducts;

    const visible = showAll ? filtered : filtered.slice(0, PAGE_SIZE);
    const canLoadMore = !showAll && filtered.length > PAGE_SIZE;

    return (
        <section id="shop" className="mx-auto w-full max-w-7xl py-16 lg:py-20">
            <div className="flex flex-col items-center text-center">
                <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                    Our skincare essentials
                </h2>
                <p className="mt-2 max-w-lg text-gray-500">
                    Filter by category
                </p>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist">

                <Button
                    role="tab"
                    aria-selected={selectedCategoryId === null}
                    onPress={() => { setSelectedCategoryId(null); setShowAll(false); }}
                    className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                        selectedCategoryId === null
                            ? "bg-lime-400 text-gray-900 shadow-sm"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                >
                    All
                </Button>

                {categories.map((cat) => {
                    const isActive = selectedCategoryId === cat.categoryId;
                    return (
                        <Button
                            key={cat.categoryId}
                            role="tab"
                            aria-selected={isActive}
                            onPress={() => { setSelectedCategoryId(cat.categoryId); setShowAll(false); }}
                            className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                                isActive
                                    ? "bg-lime-400 text-gray-900 shadow-sm"
                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                        >
                            {cat.name}
                        </Button>
                    );
                })}
            </div>

            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
                {visible.map((product) => (
                    <ProductCardComponent product={product} key={product.productId} />
                ))}
            </div>

            {filtered.length === 0 && (
                <p className="mt-12 text-center text-gray-500">No products in this category.</p>
            )}

            {canLoadMore && (
                <div className="mt-12 flex justify-center">
                    <Button
                        onPress={() => setShowAll(true)}
                        className="rounded-full border border-gray-200 bg-white px-10 py-3 text-sm font-semibold text-gray-800 shadow-sm transition hover:border-gray-300 hover:bg-gray-50"
                    >
                        Load more
                    </Button>
                </div>
            )}
        </section>
    );
}