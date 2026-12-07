"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";


interface RegisterFormValues {
  username: string;
  phoneNumber: string;
  email: string;
  password: string;
  confirmPassword: string;
  profile: string;
}

export default function RegisterForm() {
  const [submitMessage, setSubmitMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    formState: { errors },
    register,
    handleSubmit,
  } = useForm<RegisterFormValues>({
    defaultValues: {
      username: "",
      phoneNumber: "",
      email: "",
      password: "",
      confirmPassword: "",
      profile: "",
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setSubmitMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Registration failed");
      }

      setSubmitMessage(result.message || "Account created successfully.");
    } catch (error) {
      setSubmitMessage(error instanceof Error ? error.message : "Registration failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="mb-6 space-y-1.5">
        <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">Create an account</h3>
        <p className="text-sm text-zinc-500">Enter your details below to register your account</p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <label htmlFor="username" className="text-sm font-medium leading-none text-zinc-950">
            Username
          </label>
          <input
            id="username"
            type="text"
            placeholder="johndoe"
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register("username", { required: "Username is required" })}
          />
          {errors.username && <p className="text-xs text-red-600">{errors.username.message}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="phoneNumber" className="text-sm font-medium leading-none text-zinc-950">
            Phone Number
          </label>
          <input
            id="phoneNumber"
            type="tel"
            placeholder="+1 (555) 000-0000"
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register("phoneNumber", { required: "Phone number is required" })}
          />
          {errors.phoneNumber && <p className="text-xs text-red-600">{errors.phoneNumber.message}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium leading-none text-zinc-950">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="m@example.com"
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email" },
            })}
          />
          {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium leading-none text-zinc-950">
            Password
          </label>
          <input
            id="password"
            type="password"
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Password must be at least 6 characters" },
            })}
          />
          {errors.password && <p className="text-xs text-red-600">{errors.password.message}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="confirmPassword" className="text-sm font-medium leading-none text-zinc-950">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register("confirmPassword", {
              required: "Please confirm your password",
              validate: (value, values) =>
                value === values.password || "Passwords do not match",
            })}
          />
          {errors.confirmPassword && <p className="text-xs text-red-600">{errors.confirmPassword.message}</p>}
        </div>

        <input type="hidden" {...register("profile")} />

        {submitMessage && (
          <p className="rounded-md bg-zinc-100 px-3 py-2 text-sm text-zinc-700">
            {submitMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-9 w-full items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 disabled:pointer-events-none disabled:opacity-50"
        >
          {isSubmitting ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}
