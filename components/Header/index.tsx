"use client";

import { useLocale } from "next-intl";
import React, { useEffect, useState } from "react";
import NavbarElements from "./NavbarElements";
import ThemeSwitcher from "../Common/ThemeSwitcher";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import Account from "./Account";
import { usePathname } from "next/navigation";
import NavbarElementsMobile from "./NavbarElementsMobile";
import CartOnHeader from "../Cart/CartOnHeader";

const Header = () => {
  const currentPage = usePathname();
  const locale = useLocale();
  const [scrolling, setScrolling] = useState(false);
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

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setScrolling(true);
      } else {
        setScrolling(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (
    currentPage === `/${locale}/menu` ||
    currentPage === `/${locale}/sign-up` ||
    currentPage === `/${locale}/sign-in`
  ) {
    return;
  }

  return (
    <div
      className={`sticky top-0 transition-all z-40 hFlex justify-between h-fit px-2 md:px-10 xl:px-20 bg-gray-50 dark:bg-darkBg border-b
        border-primary ${
          scrolling ? "bg-gray-50/95 dark:bg-darkBg/95" : "bg-gray-50"
        }`}
    >
      {windowWidth >= 1024 ? <NavbarElements /> : <NavbarElementsMobile />}

      <div className={`hFlex gap-5 w-auto`}>
        <Link
          href="/"
          locale={locale}
          className={`flex flex-row justify-center items-center gap-1`}
        >
          <Image
            unoptimized
            src="/images/logo.png"
            alt="logo"
            height={1000}
            width={1000}
            className={`object-scale-down md:h-12 md:w-40 h-6 w-20 my-4`}
          />
        </Link>
      </div>

      {windowWidth < 1024 && (
        <div className={`me-2`}>
          <CartOnHeader />
        </div>
      )}

      {windowWidth >= 1024 && (
        <div className={`lg:flex flex-row items-center gap-3 hidden`}>
          {/* <div className={`hidden lg:block`}>
            <ThemeSwitcher />
          </div> */}

          <CartOnHeader />
          <Account />
        </div>
      )}
    </div>
  );
};

export default Header;
