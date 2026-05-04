"use client";

import { useAuthContext } from "@/context/AuthContext";
import { useTranslations } from "next-intl";
import Heading from "../Common/Heading";
import { useRouter } from "@/i18n/routing";
import { useParams } from "next/navigation";
import Loading from "../Common/Loading";

type Props = {
  setIsEditing: (value: React.SetStateAction<boolean>) => void;
};

const ProfileInfo = ({ setIsEditing }: Props) => {
  const { profile } = useParams();
  const parsedProfile = profile as string;
  const t = useTranslations("profile");
  const { authedUser, user, isUserLoading } = useAuthContext();
  const router = useRouter();

  if (!isUserLoading && !user) {
    router.push("/sign-in");
  }

  if (!authedUser) {
    router.push("/sign-in");
    return;
  }

  if (
    !isUserLoading &&
    parsedProfile.toLocaleLowerCase() !==
      authedUser?.username.toLocaleLowerCase()
  ) {
    router.push(`/${authedUser?.username}/profile`);
  }

  if (isUserLoading) {
    return (
      <div className={`vFlex justify-start gap-10 h-full w-[95%] md:w-3/4`}>
        <Heading title={t("profile")} />
        <Loading style="" />
      </div>
    );
  }

  return (
    <div className={`vFlex justify-start gap-10 h-full w-[95%] md:w-3/4`}>
      <Heading title={t("profile")} />

      <div
        className={`vFlex md:gap-y-2 w-fit p-3 md:p-4 rounded-2xl border border-third/20 dark:border-gray-500/30 bg-linear-to-tr
        dark:from-black/5 dark:via-white/5 dark:to-black/10 from-third/15 via-white/95 to-third/20 backdrop-blur-2xl`}
      >
        <div className={`vFlex md:hFlex md:gap-4 justify-between`}>
          <div
            className={`hFlex md:vFlex md:items-start justify-start gap-1 md:w-80`}
          >
            <p className={`text-primary text-xs font-bold`}>{t("name")}:</p>
            <p className={`text-gray-500 py-1`}>{authedUser.name || "-"}</p>
          </div>

          <div
            className={`hFlex md:vFlex md:items-start justify-start gap-1 md:w-80`}
          >
            <p className={`text-primary text-xs font-bold`}>{t("username")}:</p>
            <p className={`text-gray-500 py-1`}>{authedUser.username || "-"}</p>
          </div>
        </div>

        <div className={`vFlex md:hFlex md:gap-4 justify-between`}>
          <div
            className={`hFlex md:vFlex md:items-start justify-start gap-1 md:w-80`}
          >
            <p className={`text-primary text-xs font-bold`}>{t("email")}:</p>
            <p className={`text-gray-500 py-1`}>{authedUser.email || "-"}</p>
          </div>

          <div
            className={`hFlex md:vFlex md:items-start justify-start gap-1 md:w-80`}
          >
            <p className={`text-primary text-xs font-bold`}>
              {t("phoneNumber")}:
            </p>
            <p className={`text-gray-500 py-1`}>{authedUser.phone || "-"}</p>
          </div>
        </div>

        <div
          className={`hFlex md:vFlex md:items-start justify-start gap-1 w-full`}
        >
          <p className={`text-primary text-xs font-bold`}>{t("address")}:</p>
          <p className={`text-gray-500 py-1`}>{authedUser.address || "-"}</p>
        </div>
      </div>

      <div className={`flex justify-center items-center w-full`}>
        <button
          onClick={() => setIsEditing(true)}
          className={`btn bg-blue-500 hover:bg-blue-500/80 border-blue-500`}
        >
          {t("editProfile")}
        </button>
      </div>
    </div>
  );
};

export default ProfileInfo;
