import {
    getAllProductsService,
    getProductService
} from "@services/productService";

import ProductDetailClient from "@/components/shop/ProductDetailClient";

export default async function Page({ params }) {
    const { id } = await params;

    const [product, products] = await Promise.all([
        getProductService(id),
        getAllProductsService(),
    ]);

    return (
        <ProductDetailClient
            product={product}
            products={products ?? []}
        />
    );
}