import { redirect } from "next/navigation";
import { auth } from "@/lib/auth-config";
import { OWNER_UID, OWNER_EMAIL } from "@/lib/auth";
import AdminPanel from "@/components/AdminPanel";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await auth();

  if (!session?.user?.id || !session?.user?.email) {
    redirect("/admin/login");
  }

  // Verify this is the owner
  if (session.user.id !== OWNER_UID || session.user.email !== OWNER_EMAIL) {
    redirect("/admin/login?error=unauthorized");
  }

  return <AdminPanel />;
}
