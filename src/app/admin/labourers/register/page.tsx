


"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  labourerSchema,
  LabourerFormInput,
  LabourerFormValues,
} from "@/lib/validations/labourer";

import { LABOUR_SKILLS } from "@/types/labourer";

export default function RegisterLabourerPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");

const {
  register,
  handleSubmit,
  formState: { errors, isSubmitting },
} = useForm<
  LabourerFormInput,
  any,
  LabourerFormValues
>({
  resolver: zodResolver(labourerSchema),
    defaultValues: {
      fullName: "",
      age: 18,
      phoneNumber: "",
      referralPhoneNumber: "",
      location: {
        district: "",
        town: "",
        parish: "",
        village: "",
        landmark: "",
      },
      skills: [],
      experienceYears: 0,
      experienceDescription: "",
      availability: "available",
    },
  });

  async function onSubmit(data: LabourerFormValues) {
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
        setServerError(result.message || "Registration failed");
        return;
      }

      alert("Labourer registered successfully!");

      router.push("/admin/labourers");

    } catch (error) {
      console.error(error);
      setServerError("Unable to connect to the server");
    }
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100";

  const labelClass =
    "mb-1.5 block text-sm font-medium text-gray-700";

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8">
          <p className="text-sm font-medium text-green-700">
            LABOURER MANAGEMENT
          </p>

          <h1 className="mt-2 text-2xl font-bold text-gray-900">
            Register a new labourer
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Enter the worker's personal and professional details.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
        >

          {/* Personal information */}
          <section className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-semibold">
              Personal information
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">

              <div className="sm:col-span-2">
                <label className={labelClass}>Full name *</label>
                <input
                  {...register("fullName")}
                  className={inputClass}
                  placeholder="Enter full name"
                />
                <p className="text-xs text-red-600">
                  {errors.fullName?.message}
                </p>
              </div>

              <div>
                <label className={labelClass}>Age *</label>
                <input
                  type="number"
                  {...register("age", { valueAsNumber: true })}
                  className={inputClass}
                  min="18"
                />
                <p className="text-xs text-red-600">
                  {errors.age?.message}
                </p>
              </div>

              <div>
                <label className={labelClass}>Phone number *</label>
                <input
                  {...register("phoneNumber")}
                  className={inputClass}
                  placeholder="07XXXXXXXX"
                />
                <p className="text-xs text-red-600">
                  {errors.phoneNumber?.message}
                </p>
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>
                  Referral phone number
                </label>
                <input
                  {...register("referralPhoneNumber")}
                  className={inputClass}
                  placeholder="Optional"
                />
              </div>

            </div>
          </section>

          {/* Location */}
          <section className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-semibold">
              Location information
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className={labelClass}>District *</label>
                <input
                  {...register("location.district")}
                  className={inputClass}
                  placeholder="e.g. Wakiso"
                />
                <p className="text-xs text-red-600">
                  {errors.location?.district?.message}
                </p>
              </div>

              <div>
                <label className={labelClass}>
                  Town / Municipality *
                </label>
                <input
                  {...register("location.town")}
                  className={inputClass}
                  placeholder="e.g. Entebbe"
                />
                <p className="text-xs text-red-600">
                  {errors.location?.town?.message}
                </p>
              </div>

              <div>
                <label className={labelClass}>Parish</label>
                <input
                  {...register("location.parish")}
                  className={inputClass}
                  placeholder="Enter parish"
                />
              </div>

              <div>
                <label className={labelClass}>Village</label>
                <input
                  {...register("location.village")}
                  className={inputClass}
                  placeholder="Enter village"
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>
                  Nearest landmark
                </label>
                <input
                  {...register("location.landmark")}
                  className={inputClass}
                  placeholder="e.g. Near Entebbe main market"
                />
              </div>

            </div>
          </section>

          {/* Professional information */}
          <section className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-semibold">
              Professional information
            </h2>

            <label className={labelClass}>
              Construction skills *
            </label>

            <p className="mb-3 text-xs text-gray-500">
              Select all the skills that apply.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {LABOUR_SKILLS.map((skill) => (
                <label
                  key={skill}
                  className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 hover:bg-green-50"
                >
                  <input
                    type="checkbox"
                    value={skill}
                    {...register("skills")}
                    className="h-4 w-4 accent-green-600"
                  />
                  <span className="text-sm font-medium">
                    {skill}
                  </span>
                </label>
              ))}
            </div>

            <p className="mt-2 text-xs text-red-600">
              {errors.skills?.message}
            </p>

            <div className="mt-5">
              <label className={labelClass}>
                Years of experience *
              </label>

              <input
                type="number"
                min="0"
                {...register("experienceYears", {
                  valueAsNumber: true,
                })}
                className={inputClass}
              />

              <p className="text-xs text-red-600">
                {errors.experienceYears?.message}
              </p>
            </div>

            <div className="mt-5">
              <label className={labelClass}>
                Describe their experience
              </label>

              <textarea
                {...register("experienceDescription")}
                rows={4}
                className={inputClass}
                placeholder="Briefly describe previous projects and experience..."
              />
            </div>

            <div className="mt-5">
              <label className={labelClass}>
                Availability
              </label>

              <select
                {...register("availability")}
                className={inputClass}
              >
                <option value="available">Available</option>
                <option value="unavailable">Unavailable</option>
              </select>
            </div>
          </section>

          {/* Membership */}
          <section className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">
              Membership information
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              Annual membership fee: UGX 10,000
            </p>

            <div className="mt-4 rounded-lg bg-yellow-50 p-4">
              <p className="text-sm font-medium text-yellow-800">
                Default membership status: Unpaid
              </p>

              <p className="mt-1 text-xs text-yellow-700">
                Membership will be activated after payment
                has been confirmed by an administrator.
              </p>
            </div>
          </section>

          {serverError && (
            <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
              {serverError}
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => router.back()}
              className="rounded-lg border bg-white px-6 py-3 text-sm font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 rounded-lg bg-green-700 px-6 py-3 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-50"
            >
              {isSubmitting
                ? "Registering..."
                : "Register labourer"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
