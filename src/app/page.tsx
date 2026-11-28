import { getSiteData } from "@/lib/data";
import PortfolioClient from "@/components/PortfolioClient";
import { auth } from "@/lib/auth-config";
import { OWNER_EMAIL } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Home() {
  const data = await getSiteData();
  const session = await auth();
  const isOwner = session?.user?.email === OWNER_EMAIL && OWNER_EMAIL !== "";
  return <PortfolioClient data={data} isOwner={isOwner} />;
}
