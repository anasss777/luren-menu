import { useLocale } from "next-intl";
import { svgKsa, svgUk } from "../svgPaths";
import { usePathname } from "next/navigation";
import { Link } from "@/i18n/routing";

const MobileLocale = () => {
  const pathname = usePathname();
  const locale = useLocale();

  return (
    <div className={`flex flex-row gap-2`}>
      <Link
        href={pathname}
        locale="en"
        className={`${locale === "en" && "hidden"}`}
      >
        {svgUk}
      </Link>
      <Link
        href={pathname}
        locale="ar"
        className={`${locale === "ar" && "hidden"}`}
      >
        {svgKsa}
      </Link>
    </div>
  );
};

export default MobileLocale;
