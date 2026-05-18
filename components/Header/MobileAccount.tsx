"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { handleSignOut } from "@/utils/auth";
import Image from "next/image";
import { svgUser } from "../svgPaths";
import { Link } from "@/i18n/routing";
import { useAuthContext } from "@/context/AuthContext";
import LoadingCard from "../Common/LoadingCard";
import Menu from "./Menu";
import { useMenu } from "@/context/MenuContext";
import { convertToKebabCase } from "@/utils/common";

const MobileAccount = () => {
  const currentPage = usePathname();
  const t = useTranslations("accountHeader");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const router = useRouter();
  const { user, authedUser, isUserLoading } = useAuthContext();
  const { categories } = useMenu();

  const isMenuPage = currentPage === `/${locale}/menu`;

  const signOut = async () => {
    const isSignedOut = await handleSignOut();

    if (isSignedOut) {
      router.push("/sign-in");
    }
  };

  if (isUserLoading) {
    return <LoadingCard style="h-10 w-10 rounded-full" />;
  }

  if (!authedUser) {
    return (
      <div
        className={`relative block lg:hover:contrast-110 contrast-95 py-1 cursor-pointer ${
          isArabic && "rtl"
        }`}
      >
        <div className={`vFlex gap-4`}>
          {!isMenuPage && (
            <div className={`vFlex`}>
              <Link
                locale={locale}
                href="/sign-in"
                className={`block rounded py-2 ps-2 hover:opacity-50 w-full cursor-pointer ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {t("signIn")}
              </Link>
              <Link
                locale={locale}
                href="/sign-up"
                className={`block rounded py-2 ps-2 hover:opacity-50 w-full cursor-pointer ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {t("signUp")}
              </Link>
            </div>
          )}

          <ul
            className={`block flex-row justify-between border rounded-lg border-primary/50 bg-gray-100/50 dark:bg-darkBg w-[80%]`}
          >
            <div
              className={`block py-2 px-3 ${
                isArabic ? "text-right" : "text-left"
              }`}
            >
              {categories
                .sort((a, b) => a.sort_order - b.sort_order)
                .map((category, index) => (
                  <Menu
                    key={index}
                    text={isArabic ? category.name_ar : category.name_en}
                    href={`/category/${convertToKebabCase(category.name_en)}`}
                  />
                ))}
            </div>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className={`vFlex justify-start gap-2`}>
      {!isMenuPage && (
        <div className={`hFlex justify-start gap-2`}>
          {user && authedUser.photo && authedUser.photo.startsWith("https") ? (
            <Image
              unoptimized
              src={authedUser.photo}
              alt={`${authedUser.name}'s profile photo}`}
              height={400}
              width={400}
              className="object-cover h-10 w-10 rounded-full border border-green-300/50 p-0.5 bg-green-300/10 shadow-Card
            shadow-green-300/10"
            />
          ) : (
            <span>{svgUser}</span>
          )}

          <p>{authedUser.name}</p>
        </div>
      )}

      {!isMenuPage && (
        <div className={`vFlex justify-start items-start`}>
          <Link
            locale={locale}
            href={`/${authedUser.username}`}
            className={`block rounded py-2 ps-6 text-xs text-primary hover:opacity-50 w-full cursor-pointer ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            {t("profile")}
          </Link>

          <Link
            locale={locale}
            href={`/${authedUser.username}/orders`}
            className={`block rounded py-2 ps-6 text-xs text-primary hover:opacity-50 w-full cursor-pointer ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            {t("orders")}
          </Link>

          <button
            className={`block rounded py-2 ps-6 text-xs text-red-400 hover:opacity-50 w-full cursor-pointer ${
              isArabic ? "text-right" : "text-left"
            }`}
            onClick={signOut}
          >
            {t("signout")}
          </button>
        </div>
      )}

      <ul
        className={`block flex-row justify-between border rounded-lg border-primary/50 bg-gray-100/50 dark:bg-darkBg w-[80%]`}
      >
        <div
          className={`block py-2 px-3 ${isArabic ? "text-right" : "text-left"}`}
        >
          {categories
            .sort((a, b) => a.sort_order - b.sort_order)
            .map((category, index) => (
              <Menu
                key={index}
                text={isArabic ? category.name_ar : category.name_en}
                href={`/category/${convertToKebabCase(category.name_en)}`}
              />
            ))}
        </div>
      </ul>
    </div>
  );
};

export default MobileAccount;
