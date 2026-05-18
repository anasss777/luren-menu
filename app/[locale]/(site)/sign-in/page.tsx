"use client";

import { handleSignIn, handleSignInWithGoogle } from "@/utils/auth";
import { useLocale, useTranslations } from "next-intl";
import React, { FormEvent, useState } from "react";
import {
  svgEyeClosed,
  svgEyeOpen,
  svgGoogle,
  svgLoadingWhite,
} from "@/components/svgPaths";
import { Link } from "@/i18n/routing";
import Image from "next/image";
import { useAuthContext } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { Modal } from "@heroui/react";
import ChangePassword from "@/components/Profile/ChangePassword";

const SignIn = () => {
  const t = useTranslations("signUp");
  const locale = useLocale();
  const isArabic = locale === "ar";

  const [userInfo, setUserInfo] = useState({
    email: "",
    password: "",
  });
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordError2, setPasswordError2] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const { authedUser, refreshUser, user } = useAuthContext();
  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setUserInfo((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setPasswordError("");
    setEmailError("");

    if (
      userInfo.email.length >= 5 &&
      userInfo.email.includes("@") &&
      userInfo.email.includes(".") &&
      userInfo.password.length > 8
    ) {
      setIsLoading(true);

      const fetchUser = handleSignIn(userInfo.email, userInfo.password);
      if ((await fetchUser) === null) {
        setPasswordError2(t("passwordError2"));
        setIsLoading(false);
      }
      // setUser(await fetchUser);
    }
    if (
      !userInfo.email.includes("@") ||
      !userInfo.email.includes(".") ||
      userInfo.email.length < 5
    ) {
      setEmailError(t("emailError"));
    }
    if (userInfo.password.length < 8) {
      setPasswordError(t("passwordError"));
    }
  };

  const handleSubmitWithGoogle = async () => {
    const fetchUser = handleSignInWithGoogle();
    if ((await fetchUser) === null) {
      alert(t("notRegistered"));
    }
    refreshUser();
  };

  if (authedUser) {
    router.push(`/${locale}/${authedUser.username}`);
  }

  return (
    <div
      className={`vFlex lg:px-32 h-screen bg-primary ${isArabic ? "rtl" : "ltr"}`}
    >
      <form
        name="signUp"
        onSubmit={handleSubmit}
        className={`vFlex bg-white dark:bg-white/10 rounded-3xl shadow-Card shadow-third/30 border border-third/20 sm:w-fit w-[90%]`}
      >
        <Link href="/" locale={locale} className={`hFlex gap-1`}>
          <Image
            unoptimized
            src="/images/logo.png"
            alt="logo"
            height={1000}
            width={1000}
            className={`object-scale-down md:h-12 md:w-40 h-6 w-20 my-4`}
          />
        </Link>

        <p className={`text-third bg-third/20 w-full text-center py-2 text-xl`}>
          {t("signIn")}
        </p>

        <div className={`vFlex gap-2 p-5`}>
          <div className={`flex flex-col gap-1 w-full md:w-96`}>
            <input
              aria-label="email"
              name="email"
              type="email"
              placeholder={t("email")}
              value={userInfo.email}
              onChange={handleInputChange}
              required
              className={`w-full md:w-80 rounded-xl outline-none border border-third/30 focus:border-third p-3 mx-auto ltr ${
                isArabic && "placeholder:text-right"
              }`}
            />

            <p
              className={`text-[#d33] text-sm font-light w-full px-6 ${
                isArabic ? "text-right" : "text-left"
              }`}
            >
              {emailError}
            </p>

            <div className={`relative hFlex md:w-fit mx-auto`}>
              <input
                aria-label="password"
                name="password"
                type={isVisible ? "text" : "password"}
                placeholder={t("password")}
                value={userInfo.password}
                onChange={handleInputChange}
                required
                autoComplete="new-password"
                className={`w-full md:w-80 rounded-xl outline-none border border-third/30 focus:border-third p-3 mx-auto ltr ${
                  isArabic ? "placeholder:text-right ps-10" : "pe-10"
                }`}
              />
              <button
                aria-label="toggle password visibility"
                type="button"
                onClick={() => setIsVisible(!isVisible)}
                className={`absolute focus:outline-none ${isArabic ? "left-3" : "right-3"}`}
              >
                {isVisible ? (
                  <span>{svgEyeClosed}</span>
                ) : (
                  <span>{svgEyeOpen}</span>
                )}
              </button>
            </div>
            <p
              className={`text-[#d33] text-sm font-light w-full px-6 ${
                isArabic ? "text-right" : "text-left"
              }`}
            >
              {passwordError}
            </p>
          </div>

          <Modal>
            <Modal.Trigger className="-mt-3">
              <button
                type="button"
                className={`underline text-third text-sm cursor-pointer`}
              >
                {t("forgetPassword")}
              </button>
            </Modal.Trigger>

            <Modal.Backdrop>
              <Modal.Container>
                <Modal.Dialog className={`sm:max-w-120`}>
                  <Modal.CloseTrigger className="inset-e-4 start-auto" />
                  <ChangePassword />
                </Modal.Dialog>
              </Modal.Container>
            </Modal.Backdrop>
          </Modal>

          <button
            type="submit"
            disabled={isLoading}
            className={`btn flex flex-row justify-center items-center gap-2 transition-all
            duration-300 ease-linear ${
              isLoading
                ? "bg-primary/50 text-white/80 cursor-not-allowed"
                : "bg-primary shadow-lg hover:bg-primary/70"
            }`}
          >
            <span className={`${!isLoading && "hidden"}`}>
              {svgLoadingWhite}
            </span>
            {t("signIn")}
          </button>
          <p
            className={`text-[#d33] text-sm font-light w-full px-6 ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            {passwordError2}
          </p>

          <div className={`hFlex`}>
            <div
              className={`bg-linear-to-r from-transparent via-third/50 to-transparent h-px w-full`}
            ></div>
            <p className={`text-third`}>{t("or")}</p>
            <div
              className={`bg-linear-to-r from-transparent via-third/50 to-transparent h-px w-full`}
            ></div>
          </div>

          <div
            onClick={handleSubmitWithGoogle}
            className={`btn bg-third cursor-pointer flex flex-row gap-1 items-center`}
          >
            <span className={`bg-white p-1 rounded-full shadow-Card`}>
              {svgGoogle}
            </span>
            {t("signInWithGoogle")}
          </div>

          <p className="font-light text-primary text-sm mt-4">
            {t("notMember")}
            <Link
              locale={locale}
              href="/sign-up"
              className="text-third font-medium hover:underline"
            >
              {t("signup")}
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default SignIn;
