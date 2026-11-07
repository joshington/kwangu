


"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  UserPlus,
  Users,
  RefreshCw,
  Eye,
  HardHat,
} from "lucide-react";

import { LABOUR_SKILLS } from "@/types/labourer";

interface Labourer {
  _id: string;
  fullName: string;
  age: number;
  phoneNumber: string;
  location: {
    district: string;
    town: string;
  };
  skills: string[];
  experienceYears: number;
  availability: "available" | "unavailable";
  membership: {
    status: "paid" | "unpaid" | "expired";
    amount: number;
    expiresAt?: string;
  };
  verificationStatus: "pending" | "verified" | "rejected";
  createdAt: string;
}

export default function LabourersPage() {
  const [labourers, setLabourers] = useState<Labourer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedSkill, setSelectedSkill] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");

  async function fetchLabourers() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/labourers");

      if (!response.ok) {
        throw new Error("Failed to retrieve labourers.");
      }

      const data = await response.json();

      setLabourers(data.labourers ?? data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchLabourers();
  }, []);

  const districts = useMemo(
    () =>
      Array.from(
        new Set(labourers.map((worker) => worker.location?.district).filter(Boolean))
      ).sort(),
    [labourers]
  );

  const filteredLabourers = useMemo(() => {
    return labourers.filter((worker) => {
      const searchTerm = search.toLowerCase();

      const matchesSearch =
        worker.fullName?.toLowerCase().includes(searchTerm) ||
        worker.phoneNumber?.includes(searchTerm);

      const matchesSkill =
        !selectedSkill || worker.skills?.includes(selectedSkill);

      const matchesDistrict =
        !selectedDistrict ||
        worker.location?.district === selectedDistrict;

      return matchesSearch && matchesSkill && matchesDistrict;
    });
  }, [labourers, search, selectedSkill, selectedDistrict]);

  const paidCount = labourers.filter(
    (worker) => worker.membership?.status === "paid"
  ).length;

  const unpaidCount = labourers.filter(
    (worker) => worker.membership?.status === "unpaid"
  ).length;

  const availableCount = labourers.filter(
    (worker) => worker.availability === "available"
  ).length;

  function statusStyle(status: string) {
    switch (status) {
      case "paid":
      case "verified":
      case "available":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "unpaid":
      case "unavailable":
      case "rejected":
      case "expired":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-700";
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/dashboard/admin"
              className="text-sm font-medium text-green-700 hover:underline"
            >
              ← Back to dashboard
            </Link>

            <h1 className="mt-4 text-3xl font-bold text-gray-900">
              Labourers
            </h1>

            <p className="mt-2 text-gray-600">
              View and manage registered construction workers.
            </p>
          </div>

          <Link
            href="/dashboard/admin/labourers/register"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
          >
            <UserPlus size={18} />
            Register Labourer
          </Link>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <Users className="mb-3 text-green-700" size={24} />
            <p className="text-sm text-gray-500">Total Labourers</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              {labourers.length}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <HardHat className="mb-3 text-green-700" size={24} />
            <p className="text-sm text-gray-500">Available Workers</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              {availableCount}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <div className="mb-3 text-sm font-bold text-green-700">UGX</div>
            <p className="text-sm text-gray-500">Paid Memberships</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              {paidCount}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <div className="mb-3 text-sm font-bold text-red-600">UGX</div>
            <p className="text-sm text-gray-500">Unpaid Memberships</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              {unpaidCount}
            </p>
          </div>
        </div>

        {/* Search and filters */}
        <div className="mb-6 rounded-xl border bg-white p-5 shadow-sm">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="relative">
              <Search
                className="absolute left-3 top-3 text-gray-400"
                size={18}
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name or phone..."
                className="w-full rounded-lg border py-2.5 pl-10 pr-4 outline-none focus:border-green-600"
              />
            </div>

            <select
              value={selectedSkill}
              onChange={(e) => setSelectedSkill(e.target.value)}
              className="rounded-lg border px-4 py-2.5 outline-none focus:border-green-600"
            >
              <option value="">All skills</option>
              {LABOUR_SKILLS.map((skill) => (
                <option key={skill} value={skill}>
                  {skill}
                </option>
              ))}
            </select>

            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="rounded-lg border px-4 py-2.5 outline-none focus:border-green-600"
            >
              <option value="">All districts</option>
              {districts.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Labourer table */}
        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
          <div className="flex items-center justify-between border-b p-5">
            <div>
              <h2 className="font-semibold text-gray-900">
                Registered Labourers
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {filteredLabourers.length} workers found
              </p>
            </div>

            <button
              onClick={fetchLabourers}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-gray-50 disabled:opacity-50"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="p-12 text-center text-gray-500">
              Loading labourers...
            </div>
          ) : error ? (
            <div className="p-8 text-center text-red-600">
              {error}
              <button
                onClick={fetchLabourers}
                className="ml-2 font-semibold underline"
              >
                Try again
              </button>
            </div>
          ) : filteredLabourers.length === 0 ? (
            <div className="p-12 text-center">
              <Users className="mx-auto mb-3 text-gray-400" size={36} />
              <p className="font-medium text-gray-800">
                No labourers found
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Register a worker or change your search filters.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-500">
                  <tr>
                    <th className="px-5 py-4">Labourer</th>
                    <th className="px-5 py-4">Location</th>
                    <th className="px-5 py-4">Skills</th>
                    <th className="px-5 py-4">Experience</th>
                    <th className="px-5 py-4">Availability</th>
                    <th className="px-5 py-4">Membership</th>
                    <th className="px-5 py-4">Verification</th>
                    <th className="px-5 py-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredLabourers.map((worker) => (
                    <tr key={worker._id} className="hover:bg-gray-50">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-900">
                          {worker.fullName}
                        </p>
                        <p className="mt-1 text-gray-500">
                          {worker.phoneNumber}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {worker.location?.town},{" "}
                        {worker.location?.district}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex max-w-52 flex-wrap gap-1">
                          {worker.skills?.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-700"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {worker.experienceYears} years
                      </td>

                      <td className="px-5 py-4">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle(worker.availability)}`}>
                          {worker.availability}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle(worker.membership?.status ?? "")}`}>
                          {worker.membership?.status ?? "Unknown"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle(worker.verificationStatus)}`}>
                          {worker.verificationStatus}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <Link
                          href={`/dashboard/admin/labourers/${worker._id}`}
                          className="inline-flex items-center gap-1 font-medium text-green-700 hover:underline"
                        >
                          <Eye size={16} />
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
