

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CreditCard,
  Users,
  CheckCircle,
  Clock,
  Search,
  RefreshCw,
  Eye,
} from "lucide-react";

interface Labourer {
  _id: string;
  fullName: string;
  phoneNumber: string;
  location?: {
    district?: string;
    town?: string;
  };
  membership?: {
    status: "paid" | "unpaid" | "expired";
    amount: number;
    paidAt?: string;
    expiresAt?: string;
    paymentReference?: string;
  };
}

const formatUGX = (amount: number) =>
  new Intl.NumberFormat("en-UG", {
    style: "currency",
    currency: "UGX",
    maximumFractionDigits: 0,
  }).format(amount);

export default function MembershipsPage() {
  const [labourers, setLabourers] = useState<Labourer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  async function fetchLabourers() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/labourers");

      if (!response.ok) {
        throw new Error("Could not load membership records.");
      }

      const data = await response.json();
      setLabourers(data.labourers ?? data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchLabourers();
  }, []);

  const paidCount = labourers.filter(
    (worker) => worker.membership?.status === "paid"
  ).length;

  const unpaidCount = labourers.filter(
    (worker) => worker.membership?.status === "unpaid"
  ).length;

  const expiredCount = labourers.filter(
    (worker) => worker.membership?.status === "expired"
  ).length;

  const totalCollected = labourers
    .filter((worker) => worker.membership?.status === "paid")
    .reduce(
      (total, worker) => total + (worker.membership?.amount ?? 0),
      0
    );

  const filteredLabourers = useMemo(() => {
    return labourers.filter((worker) => {
      const matchesSearch =
        worker.fullName.toLowerCase().includes(search.toLowerCase()) ||
        worker.phoneNumber.includes(search);

      const status = worker.membership?.status ?? "unpaid";
      const matchesStatus =
        statusFilter === "all" || status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [labourers, search, statusFilter]);

  function statusStyle(status: string) {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800";
      case "unpaid":
        return "bg-yellow-100 text-yellow-800";
      case "expired":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-700";
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <Link
            href="/dashboard/admin"
            className="text-sm font-medium text-green-700 hover:underline"
          >
            ← Back to dashboard
          </Link>

          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Membership Management
              </h1>
              <p className="mt-2 text-gray-600">
                Monitor annual worker memberships and payment records.
              </p>
            </div>

            <button
              onClick={fetchLabourers}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-lg border bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              <RefreshCw size={16} />
              Refresh records
            </button>
          </div>
        </div>

        {/* Membership statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <Users className="mb-3 text-green-700" size={24} />
            <p className="text-sm text-gray-500">Total workers</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              {labourers.length}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <CheckCircle className="mb-3 text-green-700" size={24} />
            <p className="text-sm text-gray-500">Paid memberships</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              {paidCount}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <Clock className="mb-3 text-yellow-600" size={24} />
            <p className="text-sm text-gray-500">Unpaid memberships</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              {unpaidCount}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <CreditCard className="mb-3 text-green-700" size={24} />
            <p className="text-sm text-gray-500">Recorded collections</p>
            <p className="mt-1 text-xl font-bold text-gray-900">
              {formatUGX(totalCollected)}
            </p>
          </div>
        </div>

        <div className="mb-6 rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-3 text-gray-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search worker name or phone..."
                className="w-full rounded-lg border py-2.5 pl-10 pr-4 outline-none focus:border-green-600"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-lg border px-4 py-2.5 outline-none focus:border-green-600"
            >
              <option value="all">All memberships</option>
              <option value="paid">Paid</option>
              <option value="unpaid">Unpaid</option>
              <option value="expired">Expired</option>
            </select>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
          <div className="border-b p-5">
            <h2 className="font-semibold text-gray-900">
              Worker membership records
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {filteredLabourers.length} records found
            </p>
          </div>

          {loading ? (
            <div className="p-12 text-center text-gray-500">
              Loading membership records...
            </div>
          ) : error ? (
            <div className="p-8 text-center text-red-600">
              {error}
              <button
                onClick={fetchLabourers}
                className="ml-2 underline"
              >
                Try again
              </button>
            </div>
          ) : filteredLabourers.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              No membership records found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-500">
                  <tr>
                    <th className="px-5 py-4">Worker</th>
                    <th className="px-5 py-4">Location</th>
                    <th className="px-5 py-4">Membership fee</th>
                    <th className="px-5 py-4">Payment date</th>
                    <th className="px-5 py-4">Expiry date</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredLabourers.map((worker) => {
                    const membership = worker.membership;

                    return (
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
                          {worker.location?.town ?? "—"},{" "}
                          {worker.location?.district ?? "—"}
                        </td>

                        <td className="px-5 py-4 font-medium text-gray-700">
                          {formatUGX(membership?.amount ?? 10000)}
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          {membership?.paidAt
                            ? new Date(membership.paidAt).toLocaleDateString()
                            : "—"}
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          {membership?.expiresAt
                            ? new Date(membership.expiresAt).toLocaleDateString()
                            : "—"}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle(membership?.status ?? "unpaid")}`}
                          >
                            {membership?.status ?? "unpaid"}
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
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <p className="mt-4 text-sm text-gray-500">
          Expired memberships: {expiredCount}. Payment totals are calculated
          from worker records currently marked as paid; they are not a
          substitute for a verified payment ledger.
        </p>
      </div>
    </main>
  );
}
