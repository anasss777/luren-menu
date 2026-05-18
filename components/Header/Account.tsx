"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { handleSignOut } from "@/utils/auth";
import Image from "next/image";
import { svgUser } from "../svgPaths";
import { Link } from "@/i18n/routing";
import { useAuthContext } from "@/context/AuthContext";
import LocaleSwitcher from "./LocaleSwitcher";
import LoadingCard from "../Common/LoadingCard";

const Account = () => {
  const t = useTranslations("accountHeader");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const router = useRouter();
  const { user, authedUser, isUserLoading } = useAuthContext();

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
        className={`group relative hidden lg:block lg:hover:contrast-110 contrast-95 py-1 cursor-pointer ${
          locale === "ar" && "rtl"
        }`}
      >
        {svgUser}
        <div
          className={`border border-primary relative top-full hidden w-31.25 rounded-md bg-white py-2 transition-[top] duration-300
          group-hover:opacity-100 lg:invisible lg:absolute lg:top-[110%] lg:block lg:opacity-0 lg:shadow-lg lg:group-hover:visible
          lg:group-hover:top-full dark:bg-gray-800 ${
            locale === "ar" ? "left-0" : "right-0"
          }`}
        >
          <LocaleSwitcher />

          <Link
            locale={locale}
            href="/sign-in"
            className={`block rounded py-2 ps-3 text-xs hover:opacity-50 w-full cursor-pointer ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            {t("signIn")}
          </Link>
          <Link
            locale={locale}
            href="/sign-up"
            className={`block rounded py-2 ps-3 text-xs hover:opacity-50 w-full cursor-pointer ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            {t("signUp")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="hidden justify-end pr-16 lg:flex lg:pr-0">
      <div
        className={`group relative hidden lg:block py-1 cursor-pointer ${
          locale === "ar" && "rtl"
        }`}
      >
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

        <div
          className={`border border-primary relative top-full hidden w-32 rounded-md bg-white py-2 transition-[top] duration-300
          group-hover:opacity-100 lg:invisible lg:absolute lg:top-[110%] lg:block lg:opacity-0 lg:shadow-lg lg:group-hover:visible 
          lg:group-hover:top-full dark:bg-gray-800 ${
            locale === "ar" ? "left-0" : "right-0"
          }`}
        >
          <LocaleSwitcher />

          <Link
            locale={locale}
            href={`/${authedUser.username}`}
            className={`block rounded py-2 ps-3 text-xs text-primary hover:opacity-50 w-full cursor-pointer ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            {t("profile")}
          </Link>

          <Link
            locale={locale}
            href={`/${authedUser.username}/orders`}
            className={`block rounded py-2 ps-3 text-xs text-primary hover:opacity-50 w-full cursor-pointer ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            {t("orders")}
          </Link>

          <button
            className={`block rounded py-2 ps-3 text-xs text-red-400 hover:opacity-50 w-full cursor-pointer ${
              isArabic ? "text-right" : "text-left"
            }`}
            onClick={signOut}
          >
            {t("signout")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Account;
