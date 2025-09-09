import HomeDisplay from "@/components/pagescomp/HomeDisplay";
import {
  getimgfilters,
  getobjfilters,
  gettxtfilters,
} from "@/sanity/utils/getfilters";
import { gethome } from "@/sanity/utils/gethomemenu";
import { HomeTypes } from "@/types/homemenuTypes";

export default async function HomePgae() {
  const homeData: HomeTypes[] = await gethome();
  const txtcategories: string[] = await gettxtfilters();
  const txt: string[] = [...txtcategories, "txt"];
  const imgcategories: string[] = await getimgfilters();
  const img: string[] = [...imgcategories, "img"];
  const objcategories: string[] = await getobjfilters();
  const obj: string[] = [...objcategories, "obj"];

  return <HomeDisplay homeData={homeData[0]} txt={txt} img={img} obj={obj} />;
}
