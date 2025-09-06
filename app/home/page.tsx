import HomeDisplay from "@/components/HomeDisplay";
import { gethome } from "@/sanity/utils/gethomemenu";
import { HomeTypes } from "@/types/homemenuTypes";

export default async function HomePgae() {
  const homeData: HomeTypes[] = await gethome();

  return <HomeDisplay homeData={homeData[0]} />;
}
