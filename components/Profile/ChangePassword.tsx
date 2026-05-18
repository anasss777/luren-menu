"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import Swal from "sweetalert2";
import { getAuth, sendPasswordResetEmail } from "firebase/auth";
import { useAuthContext } from "@/context/AuthContext";
import Image from "next/image";

type Props = {
  isForgetPasswordPage?: boolean;
};

const ChangePassword = ({ isForgetPasswordPage }: Props) => {
  const t = useTranslations("changePasswordPage");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { resolvedTheme } = useTheme();
  const [invalidEmailError, setInvalidEmailError] = useState("");
  const [noEmailError, setNoEmailError] = useState("");
  const [email, setEmail] = useState("");
  const { allUsers, isAllUsersLoading } = useAuthContext();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleChangePassword = async (event: FormEvent) => {
    event.preventDefault();
    const auth = getAuth();
    let isValid = true;
    const isEmailExist = allUsers.some((user) => user.email === email);

    if (!email.includes("@") || !email.includes(".") || email.length < 5) {
      setInvalidEmailError(t("invalidEmailError"));
      isValid = false;
    } else if (!isAllUsersLoading && !isEmailExist) {
      setNoEmailError(t("noEmailError"));
      isValid = false;
    }

    if (isValid) {
      try {
        await sendPasswordResetEmail(auth, email || "");
        Swal.fire({
          title: t("passwordResetEmailSent"),
          text: t("checkEmail"),
          icon: "success",
          background: resolvedTheme === "dark" ? "#171923" : "#f5f5f5",
          confirmButtonText: t("ok"),
        });
      } catch (error: any) {
        console.log(error);

        Swal.fire({
          text: t("errorSendingResetEmail"),
          icon: "error",
          background: resolvedTheme === "dark" ? "#171923" : "#f5f5f5",
          confirmButtonText: t("ok"),
        });
      }
    }
  };

  useEffect(() => {
    setInvalidEmailError("");
    setNoEmailError("");
  }, [email]);

  return (
    <div>
      <form onSubmit={handleChangePassword} className={`vFlex gap-5`}>
        {/* Logo */}
        <Image
          unoptimized
          src="/images/logo.png"
          alt="logo"
          height={1000}
          width={1000}
          className={`object-scale-down md:h-12 md:w-40 h-6 w-20 my-4`}
        />

        <div className={`vFlex gap-2`}>
          <p className={`text-2xl font-extralight text-third text-center`}>
            {isForgetPasswordPage ? t("forgetPassword") : t("changePassword")}
          </p>

          <p className={`text-gray-400 font-light text-center text-sm -mb-3`}>
            {t("enterEmailtoResetPassword")}
          </p>
        </div>

        <div className={`vFlex gap-2`}>
          {/* Email */}
          <input
            aria-label="email"
            name="email"
            type="email"
            placeholder={t("email")}
            value={email}
            onChange={handleChange}
            required
            className={`w-full md:w-80 rounded-xl outline-none border border-third/30 focus:border-third p-3 mx-auto ltr ${
              isArabic && "placeholder:text-right"
            }`}
          />
          {invalidEmailError.length > 0 && (
            <p className={`text-[#d33] text-xs font-light w-full text-start`}>
              {invalidEmailError}
            </p>
          )}
          {noEmailError.length > 0 && (
            <p className={`text-[#d33] text-xs font-light w-full text-start`}>
              {noEmailError}
            </p>
          )}

          {/* Submit button */}
          <button
            type="submit"
            className={`btn2 hFlex gap-3 w-fit bg-primary border-primary`}
          >
            {t("send")}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChangePassword;
