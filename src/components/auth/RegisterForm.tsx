"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// 1. Define validation rules
const registerSchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must contain at least 2 characters"),

  email: z
    .string()
    .email("Please enter a valid email"),

  password: z
    .string()
    .min(8, "Password must contain at least 8 characters"),
});

// 2. Generate TypeScript type from schema
type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterForm() {
  // 3. Initialize form
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
    },
  });

  // 4. Handle valid submission
  const onSubmit = async (data: RegisterFormValues) => {
    console.log("Registration data:", data);
  };

  return (
    <div className="mx-auto max-w-md rounded-xl border p-6 shadow-sm">
      <h1 className="mb-6 text-2xl font-bold">
        Create TasyBite Account
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* Full Name */}
        <div>
          <label className="mb-1 block">Full Name</label>

          <input
            {...register("fullName")}
            className="w-full rounded-lg border p-3"
            placeholder="Enter your name"
          />

          {errors.fullName && (
            <p className="mt-1 text-sm text-red-500">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="mb-1 block">Email</label>

          <input
            {...register("email")}
            className="w-full rounded-lg border p-3"
            placeholder="Enter your email"
          />

          {errors.email && (
            <p className="mt-1 text-sm text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="mb-1 block">Password</label>

          <input
            type="password"
            {...register("password")}
            className="w-full rounded-lg border p-3"
            placeholder="Enter your password"
          />

          {errors.password && (
            <p className="mt-1 text-sm text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-orange-500 p-3 font-semibold text-white disabled:opacity-50"
        >
          {isSubmitting ? "Submitting..." : "Create Account"}
        </button>

      </form>
    </div>
  );
}