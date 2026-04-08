"use client";

import Loading from "@/components/Common/Loading";
import Overview from "@/components/Profile/Overview";
import ProfileSidebar from "@/components/Profile/Sidebar";
import { useAuthContext } from "@/context/AuthContext";
import { useLocale } from "next-intl";
import { useParams, useRouter } from "next/navigation";

const ProfilePage = () => {
  const { profile } = useParams();
  const parsedProfile = profile as string;
  const { authedUser, isUserLoading } = useAuthContext();
  const locale = useLocale();
  const router = useRouter();

  if (isUserLoading) {
    return <Loading />;
  }

  if (!authedUser) {
    router.push(`/${locale}/sign-in`);
    return;
  }

  if (authedUser?.username !== parsedProfile) {
    return <div>Nope</div>;
  }

  return router.push(`/${locale}/${authedUser?.username}/profile`);

  // return (
  //   <div
  //     className={`vFlex md:hFlex justify-start items-start! py-4 px-2 gap-4 h-fit md:h-full md:min-h-screen`}
  //   >
  //     <ProfileSidebar />

  //     {/* <Overview /> */}
  //   </div>
  // );
};

export default ProfilePage;
