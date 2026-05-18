import LocaleSwitcher from "@/components/Header/LocaleSwitcher";
import ProductsRankedByCategory from "@/components/ProductsRankedByCategory";
import Image from "next/image";

const MenuPage = () => {
  return (
    <div className={`vFlex pb-8`}>
      <div
        className={`sticky top-0 transition-all z-40 hFlex justify-between h-fit px-2 md:px-10 xl:px-20 bg-gray-50 dark:bg-darkBg border-b
        border-primary`}
      >
        <span className={`w-7.25!`}></span>

        <Image
          unoptimized
          src="/images/logo.png"
          alt="logo"
          height={1000}
          width={1000}
          className={`object-scale-down md:h-12 md:w-40 h-6 w-20 my-4 `}
        />

        <LocaleSwitcher />
      </div>

      <ProductsRankedByCategory isMenuPage />
    </div>
  );
};

export default MenuPage;
