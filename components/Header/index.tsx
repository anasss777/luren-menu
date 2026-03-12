"use client";

import { useLocale } from "next-intl";
import React, { useEffect, useState } from "react";
import NavbarElements from "./NavbarElements";
import ThemeSwitcher from "../Common/ThemeSwitcher";
import LocaleSwitcher from "./LocaleSwitcher";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import Account from "./Account";
import { usePathname } from "next/navigation";

const Header = () => {
  const currentPage = usePathname();
  const locale = useLocale();
  const [scrolling, setScrolling] = useState(false);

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
    currentPage === `/${locale}/sign-up` ||
    currentPage === `/${locale}/sign-in`
  ) {
    return;
  }

  return (
    <div
      className={`sticky top-0 transition-all z-40 flex flex-row justify-between items-center w-full h-fit py-0 lg:py-0 px-2 md:px-10
      lg:px-20 bg-gray-50 dark:bg-darkBg border-b border-primary ${
        scrolling ? "bg-gray-50/95 dark:bg-darkBg/95" : "bg-gray-50"
      }`}
    >
      <NavbarElements />

      <div className={`flex flex-row gap-5 justify-center items-center`}>
        <Link
          href="/"
          locale={locale}
          className={`flex flex-row justify-center items-center gap-1`}
        >
          <Image
            src="/images/logo.png"
            alt="logo"
            height={1000}
            width={1000}
            className={`object-scale-down md:h-12 md:w-40 h-6 w-20 my-4`}
          />
        </Link>
      </div>

      <div className={`lg:flex flex-row items-center gap-3 hidden`}>
        <div className={`hidden lg:block`}>
          <ThemeSwitcher />
        </div>

        <Account />
        <LocaleSwitcher />
      </div>
    </div>
  );
};

export default Header;
