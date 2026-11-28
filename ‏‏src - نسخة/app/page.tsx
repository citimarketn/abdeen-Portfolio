import { getSiteData } from "@/lib/data";
import PortfolioClient from "@/components/PortfolioClient";

export const dynamic = "force-dynamic";

export default async function Home() {
  const data = await getSiteData();
  return <PortfolioClient data={data} />;
}
