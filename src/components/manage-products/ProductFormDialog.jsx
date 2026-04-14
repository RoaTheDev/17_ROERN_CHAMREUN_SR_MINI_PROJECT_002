"use client";

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import useSWRMutation from "swr/mutation";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { createProductAction, updateProductAction } from "@/actions/productAction";
import { addToast } from "@heroui/react";

const COLORS = ["green", "gray", "red", "blue", "white"];
const SIZES = ["s", "m", "l", "xl", "xxl", "xxxl"];

const productSchema = z.object({
    name: z.string().min(1, "Name is required"),
    price: z.coerce.number({ invalid_type_error: "Price must be a number" }).positive("Price must be positive"),
    categoryId: z.string().min(1, "Category is required"),
    imageUrl: z.string().optional().or(z.literal("")),
    description: z.string().optional().or(z.literal("")),
    colors: z.array(z.string()).optional().default([]),
    sizes: z.array(z.string()).optional().default([]),
});

async function createFn(_, { arg }) {
    return await createProductAction(arg);
}

async function updateFn(_, { arg: { productId, body } }) {
    return await updateProductAction(productId, body);
}

export default function ProductFormDialog({ open, onOpenChange, product = null, categories = [], onSuccess }) {
    const isEdit = !!product?.productId;

    const { register, handleSubmit, control, reset, formState: { errors } } = useForm({
        resolver: zodResolver(productSchema),
        defaultValues: {
            name: "",
            price: "",
            categoryId: "",
            imageUrl: "",
            description: "",
            colors: [],
            sizes: [],
        },
    });

    const { trigger: triggerCreate, isMutating: creating } = useSWRMutation("create-product", createFn);
    const { trigger: triggerUpdate, isMutating: updating } = useSWRMutation("update-product", updateFn);

    const isMutating = creating || updating;

    useEffect(() => {
        if (product?.productId) {
            reset({
                name: product.name ?? "",
                price: product.price ?? "",
                categoryId: product.categoryId ?? "",
                imageUrl: product.imageUrl ?? "",
                description: product.description ?? "",
                colors: product.colors ?? [],
                sizes: product.sizes ?? [],
            });
        } else {
            reset({
                name: "",
                price: "",
                categoryId: "",
                imageUrl: "",
                description: "",
                colors: [],
                sizes: [],
            });
        }
    }, [product, reset]);

    async function onSubmit(data) {
        const body = {
            name: data.name,
            price: data.price,
            categoryId: data.categoryId,
            imageUrl: data.imageUrl || undefined,
            description: data.description || undefined,
            colors: data.colors,
            sizes: data.sizes,
        };

        try {
            let result;
            if (isEdit) {
                result = await triggerUpdate({ productId: product.productId, body });
            } else {
                result = await triggerCreate(body);
            }
            addToast({
                title: isEdit ? "Product updated." : "Product created.",
                color: "success",
                timeout: 3000,
            });
            onSuccess?.(result?.payload ?? result);
            onOpenChange(false);
        } catch {
            addToast({ title: "Something went wrong. Please try again.", color: "danger", timeout: 3000 });
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-2xl rounded-2xl p-0 overflow-hidden">

                <div className="px-6 pt-6 pb-4 border-b border-gray-100">
                    <div className="flex items-start justify-between">
                        <div>
                            <DialogTitle className="text-lg font-semibold text-gray-900">
                                {isEdit ? "Edit product" : "Create product"}
                            </DialogTitle>
                            <DialogDescription className="text-sm text-gray-400 mt-0.5">
                                Demo CRUD only (local state). Refresh resets changes.
                            </DialogDescription>
                        </div>
                       
                    </div>
                </div>

                <div className="px-6 py-5 flex flex-col gap-5 max-h-[65vh] overflow-y-auto">

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-medium text-gray-700">Name</label>
                            <input
                                type="text"
                                {...register("name")}
                                placeholder="Product name"
                                className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-lime-400"
                            />
                            {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-medium text-gray-700">Price</label>
                            <input
                                type="number"
                                {...register("price")}
                                placeholder="0.00"
                                className="[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none
                                border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-lime-400"
                            />
                            {errors.price && <p className="text-xs text-red-500">{errors.price.message}</p>}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-medium text-gray-700">Category</label>
                            <Controller
                                name="categoryId"
                                control={control}
                                render={({ field }) => (
                                    <Select value={field.value} onValueChange={field.onChange}>
                                        <SelectTrigger className="rounded-xl border-gray-200 text-sm">
                                            <SelectValue placeholder="Select..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categories.map((cat) => (
                                                <SelectItem key={cat.categoryId} value={cat.categoryId}>
                                                    {cat.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                            {errors.categoryId && <p className="text-xs text-red-500">{errors.categoryId.message}</p>}
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-medium text-gray-700">
                                Image URL <span className="text-gray-400 font-normal">(optional)</span>
                            </label>
                            <input
                                type="text"
                                {...register("imageUrl")}
                                placeholder="https://..."
                                className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-lime-400"
                            />
                        </div>
                    </div>

                    <Controller
                        name="colors"
                        control={control}
                        render={({ field }) => (
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-gray-700">Colors</label>
                                <div className="flex flex-wrap gap-2">
                                    {COLORS.map((color) => {
                                        const checked = field.value.includes(color);
                                        return (
                                            <button
                                                key={color}
                                                type="button"
                                                onClick={() => {
                                                    const next = checked
                                                        ? field.value.filter((v) => v !== color)
                                                        : [...field.value, color];
                                                    field.onChange(next);
                                                }}
                                                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm ${
                                                    checked
                                                        ? "border-blue-500 bg-blue-50 text-blue-700"
                                                        : "border-gray-200 text-gray-600"
                                                }`}
                                            >
                                                <span className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center ${checked ? "bg-blue-500 border-blue-500" : "border-gray-300"}`}>
                                                    {checked && (
                                                        <svg viewBox="0 0 10 10" className="w-2.5 h-2.5 text-white fill-white">
                                                            <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                    )}
                                                </span>
                                                {color}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    />

                    <Controller
                        name="sizes"
                        control={control}
                        render={({ field }) => (
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-gray-700">Sizes</label>
                                <div className="flex flex-wrap gap-2">
                                    {SIZES.map((size) => {
                                        const checked = field.value.includes(size);
                                        return (
                                            <button
                                                key={size}
                                                type="button"
                                                onClick={() => {
                                                    const next = checked
                                                        ? field.value.filter((v) => v !== size)
                                                        : [...field.value, size];
                                                    field.onChange(next);
                                                }}
                                                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm ${
                                                    checked
                                                        ? "border-blue-500 bg-blue-50 text-blue-700"
                                                        : "border-gray-200 text-gray-600"
                                                }`}
                                            >
                                                <span className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center ${checked ? "bg-blue-500 border-blue-500" : "border-gray-300"}`}>
                                                    {checked && (
                                                        <svg viewBox="0 0 10 10" className="w-2.5 h-2.5 text-white fill-white">
                                                            <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                    )}
                                                </span>
                                                {size}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    />

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-gray-700">Description</label>
                        <textarea
                            {...register("description")}
                            rows={4}
                            placeholder="Product description..."
                            className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-lime-400 resize-none"
                        />
                    </div>
                </div>

                <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3">
                    <Button
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={isMutating}
                        className="rounded-xl border-gray-200 text-gray-700 text-sm"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSubmit(onSubmit)}
                        disabled={isMutating}
                        className="rounded-xl bg-lime-400 text-gray-900 text-sm font-semibold px-5"
                    >
                        {isMutating ? "Saving..." : isEdit ? "Save changes" : "Create product"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}