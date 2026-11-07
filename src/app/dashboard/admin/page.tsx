


import Link from "next/link";
import {
  Users,
  UserPlus,
  CreditCard,
  HardHat,
  ArrowRight,
} from "lucide-react";

const dashboardCards = [
  {
    title: "Total Labourers",
    description: "View and manage registered workers.",
    href: "/dashboard/admin/labourers",
    icon: Users,
  },
  {
    title: "Register Labourer",
    description: "Add a new construction worker.",
    href: "/dashboard/admin/labourers/register",
    icon: UserPlus,
  },
  {
    title: "Memberships",
    description: "Track worker membership payments.",
    href: "/dashboard/admin/memberships",
    icon: CreditCard,
  },
];

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="text-sm font-medium text-green-700">
            Construction Workforce Management
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Admin Dashboard
          </h1>

          <p className="mt-2 text-gray-600">
            Manage labourers, registrations and memberships from one place.
          </p>
        </div>

        <div className="mb-8 rounded-2xl bg-green-800 p-8 text-white">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-white/15 p-3">
              <HardHat size={32} />
            </div>
            <div>
              <h2 className="text-xl font-semibold">
                Welcome to your workforce dashboard
              </h2>
              <p className="mt-1 text-sm text-green-100">
                Your central platform for managing construction workers.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {dashboardCards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                key={card.title}
                href={card.href}
                className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-800">
                  <Icon size={24} />
                </div>

                <h3 className="text-lg font-semibold text-gray-900">
                  {card.title}
                </h3>

                <p className="mt-2 text-sm text-gray-600">
                  {card.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-green-700">
                  Open section
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
