import Hero from "@/components/Home/Hero";
import TopCategories from "@/components/Home/TopCategories";
import ProductsRankedByCategory from "@/components/ProductsRankedByCategory";

export default function Home() {
  return (
    <main className={`flex flex-col justify-center items-center gap-8`}>
      <Hero />
      <TopCategories />
      {/* <ProductsRankedByCategory /> */}
    </main>
  );
}
