"use client";

import { useLocale, useTranslations } from "next-intl";
import ThemeSwitcher from "../Common/ThemeSwitcher";
import LocaleSwitcher from "../Header/LocaleSwitcher";
import SidebarContent from "./SidebarContent";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/routing";
import { handleSignOut } from "@/utils/auth";
import { useRouter } from "next/navigation";
import { useAuthContext } from "@/context/AuthContext";

const Sidebar = () => {
  const t = useTranslations("accountHeader");
  const currentPage = usePathname();
  const locale = useLocale();
  const isArabic = locale === "ar";
  const router = useRouter();
  const { authedUser } = useAuthContext();

  const signOut = async () => {
    const isSignedOut = await handleSignOut();

    if (isSignedOut) {
      router.push("/sign-in");
    }
  };

  if (currentPage.includes("print")) {
    return;
  }

  return (
    <div
      className={`md:flex md:flex-col items-center justify-between w-1/5 h-screen sticky shadow-Card py-3 px-2 border-r dark:border-r-gray-600
      border-r-primary hidden bg-secondary/10 dark:bg-white/10 ${
        isArabic && "border-l dark:border-l-gray-600 border-l-primary"
      }`}
    >
      {/* Logo */}
      <Link
        href={`/admin`}
        className={`flex flex-row justify-center items-center gap-1`}
      >
        <Image
          unoptimized
          src="/images/logo.png"
          alt="logo"
          height={1000}
          width={1000}
          className={`object-scale-down h-fit w-32 mb-4`}
        />
      </Link>

      <Link
        href={`/${authedUser?.username}`}
        className={`text-third font-tajawal hover:opacity-70`}
      >
        {authedUser?.name}
      </Link>

      <div
        className={`flex flex-row justify-center items-center gap-2 w-full mt-2`}
      >
        {/* Locale switcher */}
        <LocaleSwitcher />

        {/* Theme Switcher */}
        <ThemeSwitcher />
      </div>

      <SidebarContent />

      <button
        className={`block rounded py-2 ps-3 text-center text-red-400 hover:opacity-50 w-full cursor-pointer`}
        onClick={signOut}
      >
        {t("signout")}
      </button>
    </div>
  );
};

export default Sidebar;
