"use client";

import { useAuthContext } from "@/context/AuthContext";
import { Link } from "@/i18n/routing";
import { useParams, usePathname } from "next/navigation";
import { useLocale, useTranslations } from "use-intl";
import ProfileImage from "./ProfileImage";
import LoadingCard from "../Common/LoadingCard";
import { svgAdmin, white } from "../svgPaths";

const ProfileSidebar = () => {
  const { profile } = useParams();
  const parsedProfile = profile as string;
  const currentPage = usePathname();

  const t = useTranslations("profile");
  const locale = useLocale();

  const { authedUser, isUserLoading } = useAuthContext();

  const rawSections = [
    // { id: 0, name: t("overview"), pageURL: `/${profile}` },
    { id: 1, name: t("profile"), pageURL: `/${profile}/profile` },
    { id: 2, name: t("cart"), pageURL: `/${profile}/cart` },
    { id: 3, name: t("orders"), pageURL: `/${profile}/orders` },
  ];

  const sections = (() => {
    const current = currentPage.replace(`/${locale}`, "");
    const index = rawSections.findIndex(
      (s) => s.pageURL === current.split("/", 3).join("/"),
    );
    if (index === -1) return rawSections;
    return [
      rawSections[index],
      ...rawSections.slice(0, index),
      ...rawSections.slice(index + 1),
    ];
  })();

  if (isUserLoading) {
    return (
      <div
        className={`vFlex justify-start gap-4 h-fit w-full md:w-1/5 md:sticky md:top-22`}
      >
        <div className={`vFlex gap-2 p-2`}>
          <ProfileImage />

          <LoadingCard style={`h-6 w-32`} />
          <LoadingCard style={`h-4 w-16`} />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`vFlex justify-start gap-4 h-fit w-full md:w-1/5 md:sticky md:top-22`}
    >
      <div className={`vFlex p-2`}>
        <ProfileImage />

        <p className={`text-primary text-lg font-medium text-center uppercase`}>
          {authedUser?.name}
        </p>
        <p className={`text-gray-400 text-xs -mt-2 text-center`}>
          {authedUser?.username}
        </p>

        {authedUser?.is_admin === 1 && (
          <Link href={`/admin`} className={`btn bg-primary hFlex gap-2 w-fit!`}>
            <span>{svgAdmin(17, 17, white)}</span>
            <span>{t("admin")}</span>
          </Link>
        )}
      </div>

      <div
        className={`w-full overflow-x-auto md:overflow-x-visible md:overflow-y-scroll h-fit md:max-h-[28vh] xl:max-h-[33vh] flex md:flex-col
          items-center md:items-start gap-2 no-scrollbar md:p-0 pt-5 md:px-2`}
      >
        <div
          className={`flex md:flex-col md:w-full min-w-max ${
            authedUser?.username !== parsedProfile && "hidden"
          }`}
        >
          {sections.map((section, index) => (
            <Link
              href={section.pageURL}
              key={index}
              className={`pb-px md:py-2 md:px-4 lg:py-2 lg:px-5 md:rounded-xl cursor-pointer text-sm lg:text-base transition-all duration-300
              ease-linear whitespace-nowrap mx-2 my-0.5
              ${
                currentPage.split("/", 4).join("/") ===
                `/${locale}${section.pageURL}`
                  ? `text-third md:text-white md:bg-third! border-b-3 border-b-third md:border-none shadow-xl scale-[1.03]
                  dark:shadow-Card2Dark bg-gray-50 dark:bg-darkBg`
                  : "text-gray-400 hover:md:bg-third/50 hover:md:text-white/50 hover:md:shadow-lg hover:md:scale-[1.01]"
              }`}
            >
              {section.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileSidebar;
