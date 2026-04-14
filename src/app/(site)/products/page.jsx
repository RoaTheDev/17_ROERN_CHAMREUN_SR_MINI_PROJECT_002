import {getAllProductsService} from "@services/productService";
import {getAllCategoriesService} from "@services/categoryService";
import ShopFilterClient from "@components/shop/ShopFilterClient";

export default async function Page() {
    const [products, categories] = await Promise.all([
        getAllProductsService(),
        getAllCategoriesService(),
    ]);

    const categoryMap = {};
    for (const category of categories) {
        categoryMap[category.categoryId] = category.name;
    }

    const productsWithCategory = (products ?? []).map((p) => ({
        ...p,
        categoryName: categoryMap[p.categoryId] ?? "Unknown",
    }));

    return (
        <div className="w-full mx-10 px-4 py-12 lg:py-16">
            <div>
                <h1 className="text-3xl mx-8 font-semibold text-gray-900">Luxury beauty products</h1>
                <p className="text-gray-500 mx-8 mt-1">Use the filters to narrow by price and brand.</p>
            </div>
            <ShopFilterClient products={productsWithCategory} categories={categories ?? []}/>
        </div>
    );
}
