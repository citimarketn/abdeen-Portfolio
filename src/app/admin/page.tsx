import { redirect } from "next/navigation";
import { auth } from "@/lib/auth-config";
import { OWNER_EMAIL } from "@/lib/auth";
import AdminPanel from "@/components/AdminPanel";

export const dynamic = "force-dynamic";

// Prevent indexing of admin panel
export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const session = await auth();

  if (!session?.user?.email) {
    redirect("/admin/login");
  }

  // Verify this is the owner
  if (session.user.email !== OWNER_EMAIL) {
    redirect("/admin/login?error=unauthorized");
  }

  return <AdminPanel />;
}
