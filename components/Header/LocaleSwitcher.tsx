"use client";

import { useLocale } from "next-intl";
import { svgKwt, svgUk } from "../svgPaths";
import { Link, usePathname } from "@/i18n/routing";

function LocaleSwitcher() {
  const pathname = usePathname();
  const locale = useLocale();
  const isArabic = locale === "ar";

  return (
    <div
      className={`group relative md:hover:contrast-110 contrast-95 py-1 ${
        locale === "ar" && "rtl"
      }`}
    >
      {isArabic ? (
        <Link href={pathname} locale="en" className={`hFlex`}>
          <span>{svgUk}</span>
        </Link>
      ) : (
        <Link href={pathname} locale="ar" className={`hFlex`}>
          <span>{svgKwt}</span>
        </Link>
      )}
    </div>
  );
}

export default LocaleSwitcher;
