"use client";

import Loading from "@/components/Common/Loading";
import EditProfile from "@/components/Profile/edit";
import ProfileInfo from "@/components/Profile/info";
import ProfileSidebar from "@/components/Profile/Sidebar";
import { svgBigUser } from "@/components/svgPaths";
import { useAuthContext } from "@/context/AuthContext";
import { useLocale } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

const ProfilePage = () => {
  const { authedUser, isUserLoading } = useAuthContext();
  const [isEditing, setIsEditing] = useState(false);
  const locale = useLocale();
  const router = useRouter();

  if (isUserLoading) {
    return <Loading />;
  }

  if (!authedUser) {
    router.push(`/${locale}/sign-in`);
    return;
  }

  return (
    <div
      className={`vFlex md:hFlex justify-start items-start! py-4 px-2 gap-4 h-fit md:h-full md:min-h-screen`}
    >
      <ProfileSidebar />

      {isEditing ? (
        <EditProfile setIsEditing={setIsEditing} />
      ) : (
        <ProfileInfo setIsEditing={setIsEditing} />
      )}
    </div>
  );
};

export default ProfilePage;
