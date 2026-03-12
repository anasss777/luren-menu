import { useLocale } from "next-intl";
import { svgKsa, svgLocaleGreen, svgUk } from "../svgPaths";
import { Link, usePathname } from "@/i18n/routing";

type Props = {
  onAdmin?: boolean;
};

function LocaleSwitcher({ onAdmin }: Props) {
  const pathname = usePathname();
  const locale = useLocale();
  const isArabic = locale === "ar";

  return (
    <div
      className={`group relative hidden md:block md:hover:contrast-110 contrast-95 py-1 ${
        locale === "ar" && "rtl"
      }`}
    >
      {svgLocaleGreen}
      <div
        className={`border border-primary relative hidden w-31.25 rounded-md bg-white duration-300 group-hover:opacity-100 md:invisible
          md:absolute md:block md:opacity-0 md:shadow-lg md:group-hover:visible dark:bg-darkBg ${
            locale === "ar" ? "-left-3" : "-right-3"
          } ${
            onAdmin
              ? "bottom-full transition-[bottom] md:bottom-[110%] md:group-hover:bottom-full"
              : "top-full transition-[top] md:top-[110%] md:group-hover:top-full"
          }`}
      >
        {isArabic ? (
          <Link
            href={pathname}
            locale="en"
            className={`md:contrast-95 hover:contrast-125 rounded py-2 px-3 text-sm hover:opacity-50 w-full flex flex-row justify-center
            items-center gap-2 ${isArabic ? "text-right" : "text-left"}`}
          >
            <span>{svgUk}</span>
            <p>English</p>
          </Link>
        ) : (
          <Link
            href={pathname}
            locale="ar"
            className={`md:contrast-95 hover:contrast-125 rounded py-2 px-3 text-sm hover:opacity-50 w-full flex flex-row justify-center
            items-center gap-2 ${isArabic ? "text-right" : "text-left"}`}
          >
            <span>{svgKsa}</span>
            <p>العربية</p>
          </Link>
        )}
      </div>
    </div>
  );
}

export default LocaleSwitcher;
