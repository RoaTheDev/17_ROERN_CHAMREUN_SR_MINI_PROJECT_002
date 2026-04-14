"use client";

import {Button} from "@heroui/react";
import {useForm} from "react-hook-form";
import {useRouter} from "next/navigation";
import {z} from "zod"
import {zodResolver} from "@hookform/resolvers/zod";
import {registerService} from "../../../services/authService";

const registerSchema = z.object({
    name: z.string().min(1, "Full name is required"),
    email: z.email("Email must be valid"),
    password: z.string().regex(
        /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@$!%*?&])[A-Za-z0-9@$!%*?&]{8,}$/,
        "Password must have upper, lower, number, special char, min 8 chars"
    ),
    birthdate: z.string().refine(val => {
        const birthDate = new Date(val)
        const today = new Date();
        const minBirthDate = new Date(
            today.getFullYear() - 18,
            today.getMonth(),
            today.getDate()
        )
        return birthDate <= minBirthDate;
    }, "You must be at least 18 years old"),

});

export default function RegisterFormComponent() {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        setError,
        formState: {errors, isSubmitting},
    } = useForm({
        mode: "onSubmit",
        reValidateMode: "onSubmit",
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            birthdate: "",
        },
    });

    const onSubmit = async (data) => {
        try {
            const [firstName, ...fullName] = data.name.trim().split(" ");
            const payload = {
                firstName,
                lastName: fullName.join(" ") || "",
                email: data.email,
                password: data.password,
                birthDate: data.birthdate,
            };

            await registerService(payload);
            router.push("/login");
        } catch (err) {
            setError("root", {
                message: err?.message ?? "Registration failed",
            });
        }
    };

    return (
        <form
            className="mt-8 space-y-5"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
        >
            {errors.root && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                    {errors.root.message}
                </div>
            )}
            {/* Name */}
            <div>
                <label className="block text-sm font-medium text-gray-700">
                    Full name
                </label>
                <input
                    type="text"
                    {...register("name")}
                    placeholder="Jane Doe"
                    className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none ring-lime-400/20 focus:border-lime-400 focus:ring-2"
                />
                {errors.name && (
                    <p className="mt-1 text-xs text-red-500">
                        {errors.name.message}
                    </p>
                )}
            </div>

            {/* Email */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                    type="email"
                    {...register("email")}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none ring-lime-400/20 focus:border-lime-400 focus:ring-2"
                />
                {errors.email && (
                    <p className="mt-1 text-xs text-red-500">
                        {errors.email.message}
                    </p>
                )}
            </div>

            {/* Password */}
            <div>
                <label className="block text-sm font-medium text-gray-700">
                    Password
                </label>
                <input
                    type="password"
                    {...register("password")}
                    placeholder="••••••••"
                    className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none ring-lime-400/20 focus:border-lime-400 focus:ring-2"
                />
                {errors.password && (
                    <p className="mt-1 text-xs text-red-500">
                        {errors.password.message}
                    </p>
                )}
            </div>

            {/* Birthdate */}
            <div>
                <label className="block text-sm font-medium text-gray-700">
                    Birthdate
                </label>
                <input
                    type="date"
                    {...register("birthdate")}
                    className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none ring-lime-400/20 focus:border-lime-400 focus:ring-2"
                />
                {errors.birthdate && (
                    <p className="mt-1 text-xs text-red-500">
                        {errors.birthdate.message}
                    </p>
                )}
            </div>

            <Button
                type="submit"
                variant="solid"
                isDisabled={isSubmitting}
                isLoading={isSubmitting}
                className="w-full rounded-full bg-lime-400 py-3.5 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-lime-300"
            >
                {isSubmitting ? "Creating account..." : "Create account"}
            </Button>
        </form>
    );
}
