import { getAllProductsService } from "@services/productService";
import ManageProductsClient from "@components/manage-products/MangeProductClient";
import {getAllCategoriesService} from "@services/categoryService";

export default async function Page() {
    const [products, categories] = await Promise.all([
        getAllProductsService(),
        getAllCategoriesService(),
    ]);
    return <ManageProductsClient initialProducts={products ?? []} categories={categories} />;
}