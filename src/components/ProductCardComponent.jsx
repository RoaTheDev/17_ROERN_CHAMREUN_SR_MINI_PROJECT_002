"use client";

import Image from "next/image";
import Link from "next/link";
import ButtonAddComponent from "./ButtonAddComponent";
import {ProductOptionMenu} from "@components/manage-products/ProductOptionMenu";

export function StarRow({star = 4.8}) {
    return (
        <p className="flex items-center gap-0.5 text-amber-400" aria-label={`${star} stars`}>
            <span className="text-sm">★★★★★</span>
            <span className="ml-1 text-xs tabular-nums text-gray-500">{star}</span>
        </p>
    );
}

export default function ProductCardComponent({product, onEdit = null, onDelete = null}) {
    const {productId, name: productName, price, imageUrl, star} = product;
    return (
        <article
            className="group relative rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md">
            {(onEdit && onDelete) &&
                <div className="absolute top-3 right-3 z-20">
                    <ProductOptionMenu product={product} onEdit={onEdit} onDelete={onDelete}/>
                </div>}
            <Link href={`/products/${productId}`} className="block">
                <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100">
                    {imageUrl ? (
                        <Image
                            src={`${imageUrl}`}
                            alt={productName}
                            fill
                            sizes="(max-width: 768px) 50vw, 25vw"
                            className="object-cover transition group-hover:scale-[1.02]"
                        />
                    ) : (
                        <div
                            className="flex size-full items-center justify-center bg-linear-to-br from-gray-100 to-lime-50/30 text-gray-400">
                        </div>
                    )}
                </div>
            </Link>
            <div className="relative mt-4 pr-14">
                {star ?
                    <StarRow star={star}/> : <StarRow/>
                }
                <Link href={`/products/${productId}`}>
                    <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-gray-900 hover:text-lime-700">
                        {productName}
                    </h3>
                </Link>
                <p className="mt-2 text-base font-semibold tabular-nums text-gray-900">${price}</p>
            </div>
            <div className="absolute bottom-4 right-4">
                <ButtonAddComponent product={product}/>
            </div>
        </article>
    );
}
