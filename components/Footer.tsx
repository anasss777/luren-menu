"use client";

import { useAuthContext } from "@/context/AuthContext";
import { Link } from "@/i18n/routing";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { usePathname } from "next/navigation";

const Footer = () => {
  const currentPage = usePathname();
  const todayYear = new Date().getFullYear();
  const t = useTranslations("footer");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { authedUser } = useAuthContext();

  if (
    currentPage === `/${locale}/menu` ||
    currentPage === `/${locale}/sign-up` ||
    currentPage === `/${locale}/sign-in` ||
    currentPage.includes(`/${locale}/${authedUser?.username}`)
  ) {
    return;
  }

  return (
    <div
      className={`flex flex-col gap-6 py-4 px-3 mt-10 relative bottom-0 border-t border-primary ${
        isArabic ? "rtl" : "ltr"
      }`}
    >
      <div className={`flex flex-row gap-5 justify-center items-center`}>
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
            className={`object-scale-down h-12 w-40 my-4`}
          />
        </Link>
      </div>

      <div
        className={`flex flexcol lg:flex-row gap-3 w-full justify-center items-center`}
      >
        <div>
          <p className="flex justify-center font-bold text-third">
            {t("email")}
          </p>
          <a
            href="mailto:example@example.com"
            className="flex justify-center text-primary/60 text-sm"
          >
            example@example.com
          </a>
        </div>
        <div>
          <p className="flex justify-center font-bold text-third">
            {t("phoneNumber")}
          </p>
          <a
            href="tel:+123456789"
            className="flex justify-center text-primary/60 text-sm ltr"
          >
            +123456789
          </a>
        </div>
      </div>

      {/* <p
        className={`flex justify-center text-blue-100 mx-auto rtl bg-white/20 pb-1 w-full text-sm font-light ${
          isArabic ? "rtl" : "ltr"
        }`}
      >
        {t("developedBy")}
        <Link
          href="https://anas-chammam.vercel.app"
          target="_blank"
          locale={locale}
          className={`text-white font-semibold`}
        >
          &nbsp;Anas Chammam&nbsp;
        </Link>
        {todayYear}©
      </p> */}
    </div>
  );
};

export default Footer;
