"use client";

import { Link } from "@/i18n/routing";
import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";

type Props = {
  href: string;
  text: string;
};

const Menu = ({ href, text }: Props) => {
  const locale = useLocale();
  const currentPage = usePathname();

  return (
    <li className={`group relative mx-auto list-none lg:my-1`}>
      <Link
        locale={locale}
        href={href}
        className={`flex p-2 rounded-md text-primary dark:text-third lg:inline-flex lg:py-1 lg:group-hover:opacity-70 w-full
          hover:bg-primary hover:text-white dark:hover:text-white ${
            currentPage === `/${locale}${href}` &&
            "bg-primary hover:bg-primary/90 text-white dark:text-white font-semibold transition-all ease-linear"
          } ${locale === "ar" && "rtl"}`}
      >
        {text}
      </Link>
    </li>
  );
};

export default Menu;
