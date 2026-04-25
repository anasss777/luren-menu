import ProductsRankedByCategory from "@/components/ProductsRankedByCategory";
import Image from "next/image";

const MenuPage = () => {
  return (
    <div>
      <div
        className={`sticky top-0 transition-all z-40 hFlex h-fit bg-gray-50 dark:bg-darkBg border-b border-primary`}
      >
        <Image
          src="/images/logo.png"
          alt="logo"
          height={1000}
          width={1000}
          className={`object-scale-down md:h-12 md:w-40 h-6 w-20 my-4`}
        />
      </div>

      <ProductsRankedByCategory isMenuPage />
    </div>
  );
};

export default MenuPage;
