


"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Labourer {
  _id: string;
  fullName: string;
  phoneNumber: string;

  skills: string[];

  location: {
    district: string;
    town: string;
  };

  experienceYears: number;

  availability: "available" | "unavailable";

  membership: {
    status: "paid" | "unpaid" | "expired";
  };

  verificationStatus: string;
}

export default function LabourersPage() {
  const [labourers, setLabourers] = useState<Labourer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchLabourers() {
      try {
        const response = await fetch("/api/labourers");

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load labourers");
        }

        setLabourers(result.data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchLabourers();
  }, []);

  const filteredLabourers = labourers.filter((labourer) => {
    const query = search.toLowerCase();

    return (
      labourer.fullName.toLowerCase().includes(query) ||
      labourer.phoneNumber.includes(query) ||
      labourer.skills.some((skill) =>
        skill.toLowerCase().includes(query)
      ) ||
      labourer.location.district.toLowerCase().includes(query)
    );
  });

  const paidCount = labourers.filter(
    (worker) => worker.membership.status === "paid"
  ).length;

  const unpaidCount = labourers.filter(
    (worker) => worker.membership.status === "unpaid"
  ).length;

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">

      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-green-700">
              WORKFORCE MANAGEMENT
            </p>

            <h1 className="mt-2 text-2xl font-bold text-gray-900">
              Registered labourers
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage your registered construction workers.
            </p>
          </div>

          <Link
            href="/admin/labourers/register"
            className="rounded-lg bg-green-700 px-5 py-3 text-sm font-semibold text-white hover:bg-green-800"
          >
            + Register labourer
          </Link>
        </div>

        {/* Statistics */}
        <div className="mb-6 grid gap-4 sm:grid-cols-3">

          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-gray-500">
              Total labourers
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              {labourers.length}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-gray-500">
              Paid members
            </p>
            <h2 className="mt-2 text-3xl font-bold text-green-700">
              {paidCount}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-gray-500">
              Unpaid members
            </p>
            <h2 className="mt-2 text-3xl font-bold text-orange-600">
              {unpaidCount}
            </h2>
          </div>

        </div>

        {/* Search */}
        <div className="mb-5">
          <input
            type="text"
            placeholder="Search by name, phone, skill or district..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none focus:border-green-600"
          />
        </div>

        {loading ? (
          <div className="rounded-xl border bg-white p-10 text-center">
            Loading labourers...
          </div>
        ) : error ? (
          <div className="rounded-xl bg-red-50 p-5 text-red-700">
            {error}
          </div>
        ) : filteredLabourers.length === 0 ? (
          <div className="rounded-xl border bg-white p-10 text-center">
            <h3 className="font-semibold">
              No labourers found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Register your first worker or try another search.
            </p>
          </div>
        ) : (

          <div className="overflow-x-auto rounded-xl border bg-white">

            <table className="w-full text-left text-sm">
              <thead className="bg-gray-100 text-gray-600">
                <tr>
                  <th className="p-4">Name</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Skills</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Experience</th>
                  <th className="p-4">Membership</th>
                  <th className="p-4">Availability</th>
                </tr>
              </thead>

              <tbody>
                {filteredLabourers.map((worker) => (
                  <tr key={worker._id} className="border-t">

                    <td className="p-4 font-medium">
                      {worker.fullName}
                    </td>

                    <td className="p-4">
                      {worker.phoneNumber}
                    </td>

                    <td className="p-4">
                      {worker.skills.join(", ")}
                    </td>

                    <td className="p-4">
                      {worker.location.town},{" "}
                      {worker.location.district}
                    </td>

                    <td className="p-4">
                      {worker.experienceYears} years
                    </td>

                    <td className="p-4">
                      <span
                        className={
                          worker.membership.status === "paid"
                            ? "rounded-full bg-green-100 px-3 py-1 text-green-700"
                            : "rounded-full bg-orange-100 px-3 py-1 text-orange-700"
                        }
                      >
                        {worker.membership.status}
                      </span>
                    </td>

                    <td className="p-4">
                      {worker.availability}
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        )}

      </div>
    </div>
  );
}
