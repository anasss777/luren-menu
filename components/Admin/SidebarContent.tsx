"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import {
  svgCategory,
  svgHero,
  svgMenu,
  svgOrder,
  svgReports,
  svgUsers,
  third,
} from "../svgPaths";
import { Link } from "@/i18n/routing";

const SidebarContent = () => {
  const t = useTranslations("admin");
  const locale = useLocale();
  const currentPage = usePathname();

  return (
    <div
      className={`flex flex-col gap-1 items-start justify-start h-full w-full overflow-y-scroll`}
    >
      {/* Users button */}
      <Link
        href="/admin/users"
        locale={locale}
        className={`w-full py-2 text-third hover:text-gray-50 hover:bg-primary/50 transition-all duration-300 ease-linear px-2 
          rounded-md flex flex-row justify-start items-center gap-2 ${
            currentPage === `/${locale}/admin/users` &&
            "bg-primary hover:bg-primary/90 text-white font-semibold transition-all ease-linear"
          }`}
      >
        <span
          className={`dark:bg-gray-900 bg-secondary rounded-full border border-third p-1.5`}
        >
          {svgUsers}
        </span>
        {t("users")}
      </Link>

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
          className={`dark:bg-gray-900 bg-secondary rounded-full border border-third p-1.5`}
        >
          {svgMenu}
        </span>
        {t("menu")}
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
          className={`dark:bg-gray-900 bg-secondary rounded-full border border-third p-1.5`}
        >
          {svgCategory}
        </span>
        {t("categories")}
      </Link>

      {/* Order button */}
      <Link
        href="/admin/orders"
        locale={locale}
        className={`w-full py-2 text-third hover:text-gray-50 hover:bg-primary/50 transition-all duration-300 ease-linear px-2 
          rounded-md flex flex-row justify-start items-center gap-2 ${
            currentPage === `/${locale}/admin/orders` &&
            "bg-primary hover:bg-primary/90 text-white font-semibold transition-all ease-linear"
          }`}
      >
        <span
          className={`dark:bg-gray-900 bg-secondary rounded-full border border-third p-1.5`}
        >
          {svgOrder(17, 17, third)}
        </span>
        {t("orders")}
      </Link>

      {/* Hero button */}
      <Link
        href="/admin/hero"
        locale={locale}
        className={`w-full py-2 text-third hover:text-gray-50 hover:bg-primary/50 transition-all duration-300 ease-linear px-2 
          rounded-md flex flex-row justify-start items-center gap-2 ${
            currentPage === `/${locale}/admin/hero` &&
            "bg-primary hover:bg-primary/90 text-white font-semibold transition-all ease-linear"
          }`}
      >
        <span
          className={`dark:bg-gray-900 bg-secondary rounded-full border border-third p-1.5`}
        >
          {svgHero}
        </span>
        {t("hero")}
      </Link>

      {/* Reports button */}
      <Link
        href="/admin/reports"
        locale={locale}
        className={`w-full py-2 text-third hover:text-gray-50 hover:bg-primary/50 transition-all duration-300 ease-linear px-2 
          rounded-md flex flex-row justify-start items-center gap-2 ${
            currentPage === `/${locale}/admin/reports` &&
            "bg-primary hover:bg-primary/90 text-white font-semibold transition-all ease-linear"
          }`}
      >
        <span
          className={`dark:bg-gray-900 bg-secondary rounded-full border border-third p-1.5`}
        >
          {svgReports(third, 17, 17)}
        </span>
        {t("reports")}
      </Link>
    </div>
  );
};

export default SidebarContent;
