"use client";

import {Button} from "@heroui/react";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {z} from 'zod'
import {loginAction} from "@/actions/authAction";

const loginSchema = z.object({
        email: z.email({message: "email must be valid"}).min(1, "length must be greater or equal to 1"),
        password: z.string()
            .regex(/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@$!%*?&])[A-Za-z0-9@$!%*?&]{8,}$/,
                "password must have an upper, lower, special character, number, and a min length of 8")
    }
)

export default function LoginFormComponent() {
    const {
        register,
        setError,
        handleSubmit,
        formState: {errors, isSubmitting},
    } = useForm({
        mode: "onSubmit",
        reValidateMode: "onSubmit",
        resolver: zodResolver(loginSchema), defaultValues: {
            email: "",
            password: "",
        },
    });
    const onSubmit = async (data) => {
        console.log("submitting", data);
        try {
            await loginAction(data);

        } catch (err) {
            if (err?.message === "NEXT_REDIRECT") throw err;
            setError("root", {message: err?.message ?? "Invalid email or password."});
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

            <div>
                <label
                    htmlFor="login-email"
                    className="block text-sm font-medium text-gray-700"
                >
                    Email
                </label>
                <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    {...register("email")}
                    className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none ring-lime-400/20 focus:border-lime-400 focus:ring-2"
                    placeholder="you@example.com"
                />
                {errors.email && (
                    <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
                )}
            </div>

            <div>
                <label
                    htmlFor="login-password"
                    className="block text-sm font-medium text-gray-700"
                >
                    Password
                </label>
                <input
                    id="login-password"
                    type="password"
                    autoComplete="current-password"
                    {...register("password")}
                    className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none ring-lime-400/20 focus:border-lime-400 focus:ring-2"
                    placeholder="••••••••"
                />
                {errors.password && (
                    <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
                )}
            </div>

            <Button
                type="submit"
                variant="solid"
                isDisabled={isSubmitting}
                isLoading={isSubmitting}
                className="w-full rounded-full bg-lime-400 py-3.5 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-lime-300"
            >
                {isSubmitting ? "Signing in…" : "Sign in"}
            </Button>
        </form>
    );
}