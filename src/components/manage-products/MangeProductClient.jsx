'use client'
import {useState} from "react";
import {Plus} from "lucide-react";
import useSWRMutation from "swr/mutation";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue,} from "@/components/ui/select";
import {Button} from "@components/ui/button";
import {deleteProductAction} from "@actions/productAction";
import ProductCardComponent from "@components/ProductCardComponent";
import ProductFormDialog from "@components/manage-products/ProductFormDialog";
import {Dialog, DialogContent, DialogTitle} from "@components/ui/dialog";

async function deleteProduct(_, {arg: productId}) {
    return await deleteProductAction(productId);
}

export default function ManageProductsClient({initialProducts,categories}) {
    const [products, setProducts] = useState(initialProducts);
    const [sort, setSort] = useState("name-asc");
    const [editProduct, setEditProduct] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const {trigger: triggerDelete, isMutating: deleting} = useSWRMutation(
        "delete-product",
        deleteProduct
    );

    const sorted = [...products].sort((a, b) => {
        if (sort === "name-asc") return a.name.localeCompare(b.name);
        if (sort === "name-desc") return b.name.localeCompare(a.name);
        return 0;
    });
    function handleFormSuccess(savedProduct) {
        if (!savedProduct) return;
        setProducts((prev) => {
            const exists = prev.find((p) => p.productId === savedProduct.productId);
            if (exists) {
                return prev.map((p) => (p.productId === savedProduct.productId ? savedProduct : p));
            }
            return [savedProduct, ...prev];
        });
    }
    async function handleDelete() {
        if (!deleteTarget) return;
        try {
            await triggerDelete(deleteTarget.productId);
            setProducts((prev) => prev.filter((p) => p.productId !== deleteTarget.productId));
            setDeleteTarget(null);
        } catch (e) {
            console.error(e);
        }
    }

    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-6xl mx-auto px-6 py-12">

                <div className="flex justify-between items-center">

                    <div className="mb-8">
                        <h1 className="text-3xl font-semibold text-gray-900">Manage Products</h1>
                        <p className="text-gray-400 mt-1 text-sm">
                            Create, update, and delete products in this demo (local state only).
                        </p>
                    </div>
                    <div className="flex items-center gap-2 text-sm rounded-xl text-gray-600 ">
                        <span>Sort</span>
                        <Select value={sort} onValueChange={setSort} className="bg-gray-300 ">
                            <SelectTrigger className="w-36 rounded-xl border-gray-200 text-sm">
                                <SelectValue/>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                                <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                </div>

                <div className="border border-gray-200 rounded-2xl p-6">

                    <div className="flex items-center justify-between mb-6">
                        <p className="font-medium text-gray-900">Products</p>
                        <div className="flex items-center gap-3">
                            <Button
                                onClick={() => setEditProduct({})}
                                className="bg-lime-400 hover:bg-lime-500 text-gray-900 hover:text-white rounded-3xl p-5"
                            >
                                <Plus size={16} className="mr-1"/> Create product
                            </Button>
                        </div>
                    </div>

                    {sorted.length === 0 ? (
                        <div className="py-20 text-center text-gray-400 text-sm">
                            No products yet. Click &quot;Create product&quot; to add one.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {sorted.map((product) => (
                                <ProductCardComponent
                                    key={product.productId}
                                    product={product}
                                    onEdit={setEditProduct}
                                    onDelete={setDeleteTarget}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <Dialog open={!!deleteTarget} onOpenChange={(o) => !o && setDeleteTarget(null)}>
                <DialogContent className="sm:max-w-xs h-48 rounded-2xl p-0 overflow-hidden">
                    <div className="px-6 py-4 ">
                        <DialogTitle className="text-lg font-semibold text-gray-900">Delete product?</DialogTitle>
                    </div>
                    <div className="px-6 ">
                        <p className="text-sm text-gray-600">
                            Are you sure you want to remove{" "}
                            <span className="font-medium text-gray-900">{deleteTarget?.name}</span>?
                        </p>
                    </div>
                    <div className="px-6 pb-4 flex  items-center justify-end gap-3">
                        <Button
                            variant="outline"
                            onClick={() => setDeleteTarget(null)}
                            disabled={deleting}
                            className="rounded-xl border-0 border-gray-200 text-gray-700 text-sm"
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={handleDelete}
                            disabled={deleting}
                            className="rounded-md border-0 bg-red-100 hover:bg-red-200 text-red-600 text-sm font-semibold px-5"
                        >
                            {deleting ? "Deleting..." : "Delete"}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

            <ProductFormDialog
                open={!!editProduct}
                onOpenChange={(o) => !o && setEditProduct(null)}
                product={editProduct?.productId ? editProduct : null}
                categories={categories}
                onSuccess={handleFormSuccess}
            /></div>
    );
}