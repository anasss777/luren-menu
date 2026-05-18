"use client";

import React, { FormEvent, useState } from "react";
import { handleSignInWithGoogle, handleSignUp } from "@/utils/auth";
import { useLocale, useTranslations } from "next-intl";
import {
  svgEyeClosed,
  svgEyeOpen,
  svgGoogle,
  svgLoadingWhite,
} from "@/components/svgPaths";
import { Link } from "@/i18n/routing";
import Image from "next/image";
import { useAuthContext } from "@/context/AuthContext";
import { CreateUser, CreateUserError } from "@/types/user";
import { useRouter } from "next/navigation";
import Loading from "@/components/Common/Loading";

const SignUp = () => {
  const t = useTranslations("signUp");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { setUser, authedUser, isUserLoading, refreshUser } = useAuthContext();
  const router = useRouter();

  const [addDataForm, setAddDataForm] = useState<CreateUser>({
    name: "",
    username: "",
    email: "",
    phone: null,
    address: "-",
    password: "",
    confirmPassword: "",
    is_admin: 0,
    is_chef: 0,
  });

  const [addDataError, setAddDataError] = useState<CreateUserError>({
    name: "",
    username: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: "",
  });
  const [isVisible1, setIsVisible1] = useState(false);
  const [isVisible2, setIsVisible2] = useState(false);

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAddDataForm((prev) => {
      return { ...prev, [name]: value };
    });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setAddDataError({
      name: "",
      username: "",
      email: "",
      phone: "",
      address: "",
      password: "",
      confirmPassword: "",
    });

    let isValid = true;

    if (addDataForm.name.length < 1) {
      setAddDataError((prev) => {
        return { ...prev, name: t("nameError") };
      });
      isValid = false;
    }

    if (addDataForm.username.length < 1) {
      setAddDataError((prev) => {
        return { ...prev, username: t("usernameError") };
      });
      isValid = false;
    }

    if (
      !addDataForm.email.includes("@") ||
      !addDataForm.email.includes(".") ||
      addDataForm.email.length < 5
    ) {
      setAddDataError((prev) => {
        return { ...prev, email: t("emailError") };
      });
      isValid = false;
    }

    if ((addDataForm.phone ?? 0).toString().length < 8) {
      setAddDataError((prev) => {
        return { ...prev, phone: t("phoneNumberError") };
      });
      isValid = false;
    }

    if (addDataForm.password.length < 8) {
      setAddDataError((prev) => {
        return { ...prev, password: t("passwordError") };
      });
      isValid = false;
    }

    if (
      !addDataForm.confirmPassword ||
      addDataForm.confirmPassword !== addDataForm.password
    ) {
      setAddDataError((prev) => {
        return { ...prev, confirmPassword: t("confirmPasswordError") };
      });
      isValid = false;
    }

    if (isValid) {
      setIsLoading(true);
      const fetchUser = await handleSignUp(addDataForm);
      setUser(await fetchUser);
      await refreshUser();
    }
  };

  const handleSubmitWithGoogle = async () => {
    const fetchUser = handleSignInWithGoogle();
    if ((await fetchUser) === null) {
      alert(t("notRegistered"));
    }
    refreshUser();
  };

  if (!authedUser && isUserLoading) {
    return <Loading />;
  }

  if (authedUser) {
    router.push(`/${locale}/${authedUser.username}`);
  }

  return (
    <div
      className={`vFlex lg:px-32 h-screen bg-primary ${isArabic ? "rtl" : "ltr"}`}
    >
      <form
        name="signUp"
        className={`vFlex gap-5 bg-white dark:bg-white/5 rounded-3xl shadow-Card shadow-third/30 border border-third/20 sm:w-fit
          w-[95%]`}
      >
        <Link href="/" locale={locale}>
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
          {t("signUp")}
        </p>

        <div
          className={`flex flex-col gap-2 justify-center items-center py-5 px-3 md:px-5`}
        >
          <div
            className={`flex md:flex-row gap-2 md:gap-4 w-full justify-start items-start`}
          >
            <div
              className={`flex flex-col justify-center items-center w-[90%] mx-auto`}
            >
              <input
                aria-label="name"
                name="name"
                type="text"
                placeholder={t("name")}
                value={addDataForm.name}
                onChange={handleChange}
                required
                className={`w-full md:w-64 rounded-xl outline-none border border-third/30 focus:border-third p-3 mx-auto ${
                  isArabic && "rtl"
                }`}
              />
              <p
                className={`text-[#d33] text-[10px] font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {addDataError.name}
              </p>
            </div>

            <div
              className={`flex flex-col justify-center items-center w-[90%] mx-auto`}
            >
              <input
                aria-label="username"
                name="username"
                type="text"
                placeholder={t("username")}
                value={addDataForm.username}
                onChange={handleChange}
                required
                className={`w-full md:w-64 rounded-xl outline-none border border-third/30 focus:border-third p-3 mx-auto ${
                  isArabic && "rtl"
                }`}
              />
              <p
                className={`text-[#d33] text-[10px] font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {addDataError.username}
              </p>
            </div>
          </div>

          <div
            className={`flex md:flex-row gap-2 md:gap-4 w-full justify-start items-start`}
          >
            <div
              className={`flex flex-col justify-center items-center w-[90%] mx-auto`}
            >
              <input
                aria-label="email"
                name="email"
                type="email"
                placeholder={t("email")}
                value={addDataForm.email}
                onChange={handleChange}
                required
                className={`w-full md:w-64 rounded-xl outline-none border border-third/30 focus:border-third p-3 mx-auto ltr ${
                  isArabic && "placeholder:text-right"
                }`}
              />
              <p
                className={`text-[#d33] text-[10px] font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {addDataError.email}
              </p>
            </div>

            <div
              className={`flex flex-col justify-center items-center w-[90%] mx-auto`}
            >
              <div
                className={`flex flex-row justify-center items-center ltr w-full`}
              >
                <input
                  aria-label="phone"
                  name="phone"
                  type="tel"
                  placeholder={t("phoneNumber")}
                  value={
                    !addDataForm.phone || addDataForm.phone === 0
                      ? ""
                      : addDataForm.phone
                  }
                  onChange={handleChange}
                  required
                  className={`w-full md:w-64 rounded-xl outline-none border border-third/30 focus:border-third p-3 mx-auto ltr ${
                    isArabic && "placeholder:text-right"
                  }`}
                />
              </div>
              <p
                className={`text-[#d33] text-[10px] font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {addDataError.phone}
              </p>
            </div>
          </div>

          <div
            className={`flex md:flex-row gap-2 md:gap-4 w-full justify-start items-start`}
          >
            <div
              className={`flex flex-col justify-center items-center w-[90%] mx-auto`}
            >
              <div className={`relative hFlex`}>
                <input
                  aria-label="password"
                  name="password"
                  type={isVisible1 ? "text" : "password"}
                  placeholder={t("password")}
                  value={addDataForm.password}
                  onChange={handleChange}
                  required
                  autoComplete="new-password"
                  className={`w-full md:w-64 rounded-xl outline-none border border-third/30 focus:border-third p-3 mx-auto ltr pe-10 ${
                    isArabic && "placeholder:text-right"
                  }`}
                />
                <button
                  aria-label="toggle password visibility"
                  type="button"
                  onClick={() => setIsVisible1(!isVisible1)}
                  className={`absolute inset-e-4 focus:outline-none`}
                >
                  {isVisible1 ? (
                    <span>{svgEyeClosed}</span>
                  ) : (
                    <span>{svgEyeOpen}</span>
                  )}
                </button>
              </div>
              <p
                className={`text-[#d33] text-[10px] font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {addDataError.password}
              </p>
            </div>

            <div
              className={`flex flex-col justify-center items-center w-[90%] mx-auto`}
            >
              <div className={`relative hFlex`}>
                <input
                  aria-label="confirmPassword"
                  name="confirmPassword"
                  type={isVisible2 ? "text" : "password"}
                  placeholder={t("confirmPassword")}
                  value={addDataForm.confirmPassword}
                  onChange={handleChange}
                  required
                  className={`w-full md:w-64 rounded-xl outline-none border border-third/30 focus:border-third p-3 mx-auto ltr pe-10 ${
                    isArabic && "placeholder:text-right"
                  }`}
                />
                <button
                  aria-label="toggle password visibility"
                  type="button"
                  onClick={() => setIsVisible2(!isVisible2)}
                  className={`absolute inset-e-4 focus:outline-none`}
                >
                  {isVisible2 ? (
                    <span>{svgEyeClosed}</span>
                  ) : (
                    <span>{svgEyeOpen}</span>
                  )}
                </button>
              </div>
              <p
                className={`text-[#d33] text-[10px] font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {addDataError.confirmPassword}
              </p>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className={`btn bg-primary shadow-lg flex flex-row justify-center items-center gap-2 mt-3 hover:bg-primary/70 transition-all
            duration-300 ease-linear`}
          >
            <span className={`${!isLoading && "hidden"}`}>
              {svgLoadingWhite}
            </span>
            {t("signUp")}
          </button>

          <div className={`hFlex gap-`}>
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
            className={`btn bg-third cursor-pointer flex flex-row gap-1 items-center shadow-lg`}
          >
            <span className={`bg-white p-1 rounded-full shadow-Card`}>
              {svgGoogle}
            </span>
            {t("signUpWithGoogle")}
          </div>

          <p className="font-light text-primary text-sm mt-4">
            {t("alreadyMember")}
            <Link
              locale={locale}
              href="/sign-in"
              className="text-third font-medium hover:underline"
            >
              {t("signin")}
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default SignUp;
