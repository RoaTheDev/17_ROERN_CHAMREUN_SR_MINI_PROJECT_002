'use client'

import {addToast, Button} from "@heroui/react";
import React from "react";
import {useCartStore} from "@/store/cartStore";

export default function ButtonAddComponent({product}) {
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

    return (
        <Button
            isIconOnly
            onPress={handleAdd}
            aria-label="Add to cart"
            className={`size-11 rounded-full bg-lime-400 text-xl font-light text-gray-900 shadow-sm transition hover:bg-lime-300 active:scale-95}`}
        >
            +
        </Button>
    );
}
