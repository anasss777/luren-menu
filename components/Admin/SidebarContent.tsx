"use client";

import React from "react";
import { createSharedPathnamesNavigation } from "next-intl/navigation";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { svgCategory, svgMenu, svgOverview } from "../svgPaths";

const locales = ["ar", "en"];
const { Link } = createSharedPathnamesNavigation({ locales });

const SidebarContent = () => {
  const t = useTranslations("admin");
  const locale = useLocale();
  const currentPage = usePathname();

  return (
    <div
      className={`flex flex-col gap-1 items-start justify-start h-full w-full overflow-y-scroll`}
    >
      {/* dashboard button */}
      {/* <Link
        href="/admin"
        locale={locale}
        className={`w-full py-2 text-third hover:text-gray-50 hover:bg-primary/50 transition-all duration-300 ease-linear px-2 
          rounded-md flex flex-row justify-start items-center gap-2 ${
            currentPage === `/${locale}/admin` &&
            "bg-primary hover:bg-primary/90 text-white font-semibold transition-all ease-linear"
          }`}
      >
        <span
          className={`dark:bg-gray-900 bg-secondary rounded-full border border-third p-[6px]`}
        >
          {svgOverview}
        </span>
        {t("overview")}
      </Link> */}

      {/* Menu button */}
      <Link
        href="/admin/product"
        locale={locale}
        className={`w-full py-2 text-third hover:text-gray-50 hover:bg-primary/50 transition-all duration-300 ease-linear px-2 
          rounded-md flex flex-row justify-start items-center gap-2 ${
            currentPage === `/${locale}/admin/product` &&
            "bg-primary hover:bg-primary/90 text-white font-semibold transition-all ease-linear"
          }`}
      >
        <span
          className={`dark:bg-gray-900 bg-secondary rounded-full border border-third p-[6px]`}
        >
          {svgMenu}
        </span>
        {t("menu")}
      </Link>

      {/* Add to Menu button */}
      <Link
        href="/admin/product/add"
        locale={locale}
        className={`w-full py-2 text-third hover:text-gray-50 hover:bg-primary/50 transition-all duration-300 ease-linear px-2 
          rounded-md flex flex-row justify-start items-center gap-2 ${
            currentPage === `/${locale}/admin/product/add` &&
            "bg-primary hover:bg-primary/90 text-white font-semibold transition-all ease-linear"
          }`}
      >
        <span
          className={`dark:bg-gray-900 bg-secondary rounded-full border border-third p-[6px]`}
        >
          {svgMenu}
        </span>
        {t("addToMenu")}
      </Link>

      {/* Category button */}
      <Link
        href="/admin/category"
        locale={locale}
        className={`w-full py-2 text-third hover:text-gray-50 hover:bg-primary/50 transition-all duration-300 ease-linear px-2 
          rounded-md flex flex-row justify-start items-center gap-2 ${
            currentPage === `/${locale}/admin/category` &&
            "bg-primary hover:bg-primary/90 text-white font-semibold transition-all ease-linear"
          }`}
      >
        <span
          className={`dark:bg-gray-900 bg-secondary rounded-full border border-third p-[6px]`}
        >
          {svgCategory}
        </span>
        {t("categories")}
      </Link>

      {/* Add to categories button */}
      <Link
        href="/admin/category/add"
        locale={locale}
        className={`w-full py-2 text-third hover:text-gray-50 hover:bg-primary/50 transition-all duration-300 ease-linear px-2 
          rounded-md flex flex-row justify-start items-center gap-2 ${
            currentPage === `/${locale}/admin/category/add` &&
            "bg-primary hover:bg-primary/90 text-white font-semibold transition-all ease-linear"
          }`}
      >
        <span
          className={`dark:bg-gray-900 bg-secondary rounded-full border border-third p-[6px]`}
        >
          {svgCategory}
        </span>
        {t("addToCategories")}
      </Link>
    </div>
  );
};

export default SidebarContent;
