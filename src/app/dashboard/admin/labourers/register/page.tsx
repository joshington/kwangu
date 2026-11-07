


"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";

import {
  LABOUR_SKILLS,
} from "@/types/labourer";

import {
  labourerSchema,
  LabourerFormInput,
  LabourerFormValues,
} from "@/lib/validations/labourer";

export default function RegisterLabourerPage() {
  const [success, setSuccess] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<
    LabourerFormInput,
    unknown,
    LabourerFormValues
  >({
    resolver: zodResolver(labourerSchema),
    defaultValues: {
      skills: [],
      availability: "available",
      experienceYears: 0,
      age: 18,
      location: {
        district: "",
        town: "",
        parish: "",
        village: "",
        landmark: "",
      },
    },
  });

  async function onSubmit(data: LabourerFormValues) {
    setSuccess("");
    setServerError("");

    try {
      const response = await fetch("/api/labourers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to register labourer");
      }

      setSuccess("Labourer registered successfully!");

      window.location.href = "/dashboard/admin/labourers";
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    }
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100";

  const labelClass = "block text-sm font-medium text-gray-700";

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/dashboard/admin"
          className="text-sm font-medium text-green-700 hover:underline"
        >
          ← Back to dashboard
        </Link>

        <div className="mb-8 mt-5">
          <h1 className="text-3xl font-bold text-gray-900">
            Register Labourer
          </h1>
          <p className="mt-2 text-gray-600">
            Enter the worker's information to add them to your workforce database.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8"
        >
          <section>
            <h2 className="mb-5 text-lg font-semibold text-gray-900">
              Personal information
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Full name *</label>
                <input {...register("fullName")} className={inputClass} />
                {errors.fullName && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>Age *</label>
                <input
                  type="number"
                  {...register("age")}
                  className={inputClass}
                />
                {errors.age && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.age.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>Phone number *</label>
                <input
                  {...register("phoneNumber")}
                  placeholder="e.g. 07XXXXXXXX"
                  className={inputClass}
                />
                {errors.phoneNumber && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.phoneNumber.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>Referral phone number</label>
                <input
                  {...register("referralPhoneNumber")}
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-5 text-lg font-semibold text-gray-900">
              Location
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              {(
                ["district", "town", "parish", "village", "landmark"] as const
              ).map((field) => (
                <div key={field}>
                  <label className={labelClass}>
                    {field.charAt(0).toUpperCase() + field.slice(1)}
                    {["district", "town"].includes(field) ? " *" : ""}
                  </label>

                  <input
                    {...register(`location.${field}`)}
                    className={inputClass}
                  />

                  {errors.location?.[field] && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.location[field]?.message}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-5 text-lg font-semibold text-gray-900">
              Skills and experience
            </h2>

            <div>
              <p className={labelClass}>Select worker skills *</p>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {LABOUR_SKILLS.map((skill) => (
                  <label
                    key={skill}
                    className="flex items-center gap-3 rounded-lg border border-gray-200 p-3"
                  >
                    <input
                      type="checkbox"
                      value={skill}
                      {...register("skills")}
                      className="h-4 w-4 accent-green-700"
                    />
                    <span className="text-sm text-gray-700">{skill}</span>
                  </label>
                ))}
              </div>

              {errors.skills && (
                <p className="mt-2 text-sm text-red-600">
                  {errors.skills.message}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label className={labelClass}>Years of experience *</label>
              <input
                type="number"
                min="0"
                {...register("experienceYears")}
                className={inputClass}
              />
              {errors.experienceYears && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.experienceYears.message}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label className={labelClass}>
                Describe the worker's experience
              </label>
              <textarea
                {...register("experienceDescription")}
                rows={4}
                className={inputClass}
                placeholder="Describe previous projects and relevant experience..."
              />
            </div>
          </section>

          <section>
            <h2 className="mb-5 text-lg font-semibold text-gray-900">
              Availability
            </h2>

            <select
              {...register("availability")}
              className={inputClass}
            >
              <option value="available">Available for work</option>
              <option value="unavailable">Currently unavailable</option>
            </select>
          </section>

          {serverError && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {serverError}
            </p>
          )}

          {success && (
            <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Registering..." : "Register Labourer"}
          </button>
        </form>
      </div>
    </main>
  );
}
