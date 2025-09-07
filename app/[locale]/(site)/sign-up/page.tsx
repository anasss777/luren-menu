"use client";

import React, { FormEvent, use, useEffect, useState } from "react";
import firebase from "@/firebase";
import { useRouter } from "next/navigation";
import { handleSignUp, handleSignUpWithGoogle } from "@/utils/auth";
import { useLocale, useTranslations } from "next-intl";
import { svgGoogle, svgLoadingWhite } from "@/components/svgPaths";
import { createSharedPathnamesNavigation } from "next-intl/navigation";
import { countries } from "@/components/countries";
import { Autocomplete, AutocompleteItem } from "@nextui-org/autocomplete";
import { Select, SelectItem } from "@nextui-org/react";
import { PhoneNumberUtil } from "google-libphonenumber";
import Image from "next/image";

const locales = ["ar", "en"];
const { Link } = createSharedPathnamesNavigation({ locales });

const SignUp = () => {
  const t = useTranslations("signUp");
  const locale = useLocale();
  const isArabic = locale === "ar";

  const [firstName, setFirstName] = useState("");
  const [firstNameError, setFirstNameError] = useState("");

  const [lastName, setLastName] = useState("");
  const [lastNameError, setLastNameError] = useState("");

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const [phoneNumber, setPhoneNumber] = useState(0);
  const [phoneNumberError, setPhoneNumberError] = useState("");
  const [dialCode, setDialCode] = useState("");
  const [countryCode, setCountryCode] = useState("");

  const [gender, setGender] = useState("");
  const [genderError, setGenderError] = useState("");

  const [country, setCountry] = useState("");
  const [countryError, setCountryError] = useState("");

  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const [user, setUser] = useState<firebase.User | null | undefined>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = firebase.auth().onAuthStateChanged((user) => {
      setUser(user);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  const router = useRouter();

  const phoneUtil = PhoneNumberUtil.getInstance();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setFirstNameError("");
    setLastNameError("");
    setEmailError("");
    setPhoneNumberError("");
    setGenderError("");
    setCountryError("");
    setPasswordError("");
    setConfirmPasswordError("");

    let isValid = true;

    if (firstName.length < 1) {
      setFirstNameError(t("firstNameError"));
      isValid = false;
    }
    if (lastName.length < 1) {
      setLastNameError(t("lastNameError"));
      isValid = false;
    }
    if (!email.includes("@") || !email.includes(".") || email.length < 5) {
      setEmailError(t("emailError"));
      isValid = false;
    }
    if (!phoneNumber || phoneNumber < 1) {
      setPhoneNumberError(t("phoneNumberError"));
      isValid = false;
    } else {
      try {
        const parsedNumber = phoneUtil.parse(
          phoneNumber.toString(),
          countryCode
        );
        if (!phoneUtil.isValidNumber(parsedNumber)) {
          setPhoneNumberError(t("phoneNumberError"));
          isValid = false;
        }
      } catch (error) {
        setPhoneNumberError(t("phoneNumberError"));
        isValid = false;
      }
    }
    if (gender.length < 1) {
      setGenderError(t("genderError"));
      isValid = false;
    }
    if (country.length < 1) {
      setCountryError(t("countryError"));
      isValid = false;
    }
    if (password.length < 8) {
      setPasswordError(t("passwordError"));
      isValid = false;
    }
    if (confirmPassword !== password) {
      setConfirmPasswordError(t("confirmPasswordError"));
      isValid = false;
    }

    if (isValid) {
      setIsLoading(true);
      const fetchUser = handleSignUp({
        firstName,
        lastName,
        email,
        phoneNumber,
        gender,
        country,
        password,
        confirmPassword,
      });
      setUser(await fetchUser);
    }
  };

  const onInputChange = (value: string) => {
    setCountry(value);
    const selectedCountry = countries.find(
      (item) => item.countryAr === value || item.countryEn === value
    );

    setDialCode(selectedCountry?.phone || "");
    setCountryCode(selectedCountry?.code || "");
  };

  const handleGenderSelected = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setGender(e.target.value);
  };

  const handleSubmitWithGoogle = async () => {
    const fetchUser = handleSignUpWithGoogle();
    setUser(await fetchUser);
  };

  if (user) {
    router.push(`/${locale}/${user.uid}`);
  }

  return (
    <div
      className={`flex flex-col justify-center items-center w-full lg:px-32 py-20 ${
        isArabic ? "rtl" : "ltr"
      }`}
    >
      <form
        name="signUp"
        className={`flex flex-col gap-5 justify-center items-center bg-white dark:bg-white/5 rounded-3xl shadow-Card lg:w-fit w-[90%]`}
      >
        <p className={`text-third text-3xl mt-10`}>{t("signUp")}</p>

        <div className={`flex flex-col gap-5 justify-center items-center p-5`}>
          <div
            className={`flex md:flex-row flex-col gap-4 w-full justify-start items-start`}
          >
            <div
              className={`flex flex-col justify-center items-center w-[90%] mx-auto`}
            >
              <input
                aria-label="firstName"
                name="firstName"
                type="text"
                placeholder={t("firstName")}
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                className={`rounded-md outline-none border dark:border-transparent focus:border-primary/50 p-3 w-full mx-auto ${
                  isArabic && "rtl"
                }`}
              />
              <p
                className={`text-[#d33] text-sm font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {firstNameError}
              </p>
            </div>

            <div
              className={`flex flex-col justify-center items-center w-[90%] mx-auto`}
            >
              <input
                aria-label="lastName"
                name="lastName"
                type="text"
                placeholder={t("lastName")}
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
                className={`rounded-md outline-none border dark:border-transparent focus:border-primary/50 p-3 w-full mx-auto ${
                  isArabic && "rtl"
                }`}
              />
              <p
                className={`text-[#d33] text-sm font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {lastNameError}
              </p>
            </div>
          </div>

          <div
            className={`flex md:flex-row flex-col gap-4 w-full justify-start items-start`}
          >
            <div
              className={`flex flex-col justify-center items-center w-[90%] mx-auto`}
            >
              <Select
                aria-label="gender"
                dir={isArabic ? "rtl" : "ltr"}
                placeholder={t("gender")}
                selectedKeys={[gender]}
                style={{ height: "56px" }}
                onChange={handleGenderSelected}
              >
                <SelectItem key={t("male")} className={`mx-0`}>
                  {t("male")}
                </SelectItem>
                <SelectItem key={t("female")} className={`mx-0`}>
                  {t("female")}
                </SelectItem>
              </Select>
              <p
                className={`text-[#d33] text-sm font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {genderError}
              </p>
            </div>

            <div
              className={`flex flex-col justify-center items-center w-[90%] mx-auto`}
            >
              <Autocomplete
                aria-label="country"
                name="country"
                label={t("country")}
                onInputChange={onInputChange}
              >
                {countries.map((country) => (
                  <AutocompleteItem
                    key={country.code}
                    value={country.code}
                    className={`mx-0`}
                  >
                    {isArabic ? country.countryAr : country.countryEn}
                  </AutocompleteItem>
                ))}
              </Autocomplete>
              <p
                className={`text-[#d33] text-sm font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {countryError}
              </p>
            </div>
          </div>

          <div
            className={`flex md:flex-row flex-col gap-4 w-full justify-start items-start`}
          >
            <div
              className={`flex flex-col justify-center items-center w-[90%] mx-auto`}
            >
              <input
                aria-label="email"
                name="email"
                type="email"
                placeholder={t("email")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={`rounded-md outline-none border dark:border-transparent focus:border-primary/50 p-3 w-full mx-auto ${
                  isArabic && "rtl"
                }`}
              />
              <p
                className={`text-[#d33] text-sm font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {emailError}
              </p>
            </div>

            <div
              className={`flex flex-col justify-center items-center w-[90%] mx-auto`}
            >
              <div className={`flex flex-row justify-center items-center ltr`}>
                <div
                  className={`bg-primary rounded-s-md text-white p-3 w-[15%]`}
                >
                  {`+${dialCode}`}
                </div>

                <input
                  aria-label="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  placeholder={t("phoneNumber")}
                  value={phoneNumber === 0 ? "" : phoneNumber}
                  onChange={(e) => setPhoneNumber(+e.target.value)}
                  required
                  className={`rounded-e-md outline-none border dark:border-transparent focus:border-primary/50 px-3 py-[11px] dark:py-3
                    w-[85%] ${
                      isArabic
                        ? "placeholder:text-right"
                        : "placeholder:text-left"
                    }`}
                />
              </div>
              <p
                className={`text-[#d33] text-sm font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {phoneNumberError}
              </p>
            </div>
          </div>

          <div
            className={`flex md:flex-row flex-col gap-4 w-full justify-start items-start`}
          >
            <div
              className={`flex flex-col justify-center items-center w-[90%] mx-auto`}
            >
              <input
                aria-label="password"
                name="password"
                type="password"
                placeholder={t("password")}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className={`rounded-md outline-none border dark:border-transparent focus:border-primary/50 p-3 w-full mx-auto ${
                  isArabic && "rtl"
                }`}
              />
              <p
                className={`text-[#d33] text-sm font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {passwordError}
              </p>
            </div>

            <div
              className={`flex flex-col justify-center items-center w-[90%] mx-auto`}
            >
              <input
                aria-label="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder={t("confirmPassword")}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className={`rounded-md outline-none border dark:border-transparent focus:border-primary/50 p-3 w-full mx-auto ${
                  isArabic && "rtl"
                }`}
              />
              <p
                className={`text-[#d33] text-sm font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {confirmPasswordError}
              </p>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className={`btn bg-primary shadow-lg flex flex-row justify-center items-center gap-2`}
          >
            {t("signUp")}
            <span className={`${!isLoading && "hidden"}`}>
              {svgLoadingWhite}
            </span>
          </button>

          <div className={`border-t border-t-primary/60 w-full`}></div>

          <div
            onClick={handleSubmitWithGoogle}
            className={`btn bg-third cursor-pointer flex flex-row gap-1 items-center shadow-lg`}
          >
            <span className={`bg-white p-1 rounded-full shadow-Card`}>
              {svgGoogle}
            </span>
            {t("signUpWithGoogle")}
          </div>

          <p className="font-light text-third text-sm">
            {t("alreadyMember")}
            <Link
              locale={locale}
              href="/sign-in"
              className="text-primary font-medium hover:underline"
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
