


import { auth } from "@/auth";
import { redirect } from "next/navigation";
import AdminLogoutButton from "@/components/admin-logout-button";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  if (!session?.user || session.user.role !== "admin") {
    redirect("/auth/login");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b bg-white px-6 py-4">
        <div>
          <p className="font-semibold text-gray-900">
            Construction Workforce
          </p>
          <p className="text-xs text-gray-500">
            Administrator: {session.user.email}
          </p>
        </div>

        <AdminLogoutButton />
      </header>

      {children}
    </div>
  );
}
