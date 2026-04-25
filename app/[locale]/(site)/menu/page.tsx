"use client";

import LocaleSwitcher from "@/components/Header/LocaleSwitcher";
import NavbarElements from "@/components/Header/NavbarElements";
import ProductsRankedByCategory from "@/components/ProductsRankedByCategory";
import Image from "next/image";
import { useEffect, useState } from "react";

const MenuPage = () => {
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    const updateWidth = () => {
      const width = window.innerWidth;
      setWindowWidth(width);
    };

    updateWidth(); // Set initial value
    window.addEventListener("resize", updateWidth); // Update on resize

    return () => window.removeEventListener("resize", updateWidth); // Cleanup
  }, []);

  return (
    <div>
      <div
        className={`sticky top-0 transition-all z-40 hFlex justify-between h-fit px-2 md:px-10 xl:px-20 bg-gray-50 dark:bg-darkBg border-b
        border-primary`}
      >
        <span className={`w-7.25!`}></span>

        <Image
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
