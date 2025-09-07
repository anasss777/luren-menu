"use client";

import firebase from "@/firebase";
import { Profile } from "@/types/profile";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { createSharedPathnamesNavigation } from "next-intl/navigation";
import { handleSignOut } from "@/utils/auth";
import { svgBigUser, svgEdit, svgLoadingWhite } from "@/components/svgPaths";
import { useStateContext } from "@/context/stateContext";
import Image from "next/image";
import Popup from "reactjs-popup";
import EditProfile from "@/components/Profile/EditProfile";
import Loading from "@/components/Common/Loading";
const locales = ["ar", "en"];
const { Link } = createSharedPathnamesNavigation({ locales });

type Props = {
  params: { profile: string };
};

const ProfilePage = ({ params }: Props) => {
  const id = params.profile;
  const router = useRouter();
  const t = useTranslations("profile");
  const locale = useLocale();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);
  const [openEditProfile, setOpenEditProfile] = useState(false);
  const { isAdmin } = useStateContext();

  useEffect(() => {
    const unsubscribeAuth = firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        const db = firebase.firestore();
        const docRef = db.collection("profiles").doc(id);

        const unsubscribeProfile = docRef.onSnapshot(
          (doc) => {
            if (doc.exists) {
              setProfile({
                userId: doc.id,
                ...doc.data(),
              } as Profile);
            } else {
              console.log("No such profile!");
            }
            setLoading(false);
          },
          (error) => {
            console.log("Error getting profile:", error);
            setLoading(false);
          }
        );

        // Cleanup function to unsubscribe from the snapshot listener
        return () => {
          unsubscribeProfile();
          unsubscribeAuth();
        };
      } else {
        // User is not authenticated, redirect to sign-in page
        router.push(`/${locale}/sign-up`);
      }
    });

    // Cleanup function to unsubscribe from the auth listener
    return () => unsubscribeAuth();
  }, [id, locale, router]);

  if (!profile || loading) {
    return <Loading />;
  }

  return (
    <div
      className={`flex flex-col justify-center items-center gap-2 py-20 px-10 lg:px-32`}
    >
      <div
        className={`flex flex-col justify-center items-center md:flex-row md:justify-start md:items-start md:gap-5`}
      >
        {/* Profile image */}
        <div className={`pt-3`}>
          {profile.profileImage ? (
            <Image
              src={profile.profileImage}
              alt={profile.name}
              height={500}
              width={500}
              priority
              className={`object-cover h-20 w-20 rounded-full border-2 border-primary shadow-lg`}
            />
          ) : (
            <span>{svgBigUser}</span>
          )}
        </div>

        {/* User info */}
        <div
          className={`flex flex-col justify-center items-center md:justify-start md:items-start gap-2 text-sm font-light`}
        >
          <p className={`font-bold text-primary`}>{`${profile.name}`}</p>
          <p className={`font-extralight`}>{profile?.email}</p>
          <p className={`font-extralight`}>
            {profile?.country ? profile?.country : "-"}
          </p>
          <p className={`font-extralight`}>
            {profile?.phoneNumber ? profile?.phoneNumber : "-"}
          </p>
        </div>
      </div>

      {/* Edit profile info */}
      <Popup
        trigger={
          <div
            className={`flex flex-row justify-center items-center gap-2 bg-third/20 dark:bg-third/10 btn border border-third
          hover:px-6 mb-5`}
          >
            <span>{svgEdit}</span>
            <p className={`text-third text-sm`}>{t("edit")}</p>
          </div>
        }
        open={openEditProfile}
        onOpen={() => setOpenEditProfile(!openEditProfile)}
        modal
        nested
        lockScroll
        overlayStyle={{
          background: "#000000cc",
        }}
        contentStyle={{
          width: "90%",
        }}
      >
        <EditProfile
          openEditProfile={openEditProfile}
          setOpenEditProfile={setOpenEditProfile}
          profile={profile}
        />
      </Popup>

      {/* Admin page */}
      {isAdmin && (
        <Link
          href="/admin"
          locale={locale}
          className={`btn bg-primary shadow-lg flex flex-row justify-center items-center gap-2`}
        >
          {t("manageWebsite")}
        </Link>
      )}

      {/* Sign out */}
      <div
        className={`btn bg-[#d33] flex flex-row justify-center items-center gap-2`}
        onClick={() => {
          handleSignOut();
          setSigningOut(true);
        }}
      >
        {t("signOut")}
        {signingOut && svgLoadingWhite}
      </div>
    </div>
  );
};

export default ProfilePage;
