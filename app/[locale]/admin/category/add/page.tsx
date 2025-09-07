"use client";

import Loading from "@/components/Common/Loading";
import { svgLoadingWhite } from "@/components/svgPaths";
import { addCategory } from "@/utils/category";
import { Input } from "@nextui-org/react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminAddCategory = () => {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("admin");
  const [nameAr, setNameAr] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const canSubmit = nameAr.trim() !== "" && nameEn.trim() !== "";

  const handleSubmit = useCallback(() => {
    if (!canSubmit) return;

    setIsPosting(true);
    addCategory({ nameAr, nameEn })
      .then(() => {
        toast.success(t("success"));
        setTimeout(() => {
          setIsPosting(false);
          router.push(`/${locale}/admin/category`);
        }, 1500);
      })
      .catch(() => {
        toast.error(t("error"));
        setIsPosting(false);
      });
  }, [nameAr, nameEn, canSubmit, t, router, locale]);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      <ToastContainer />

      <head>
        <title>{`${t("luren")} | ${t("addToCategories")}`}</title>
        <meta content="width=device-width, initial-scale=1" name="viewport" />
        <meta name="description" content={t("description")} />
        <link rel="icon" href="/images/logo-icon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&family=Marhey:wght@300..700&family=Noto+Kufi+Arabic:wght@100..900&display=swap"
          rel="stylesheet"
        />
      </head>

      <div
        className={`flex flex-col justify-start items-center gap-5 w-full h-screen pt-20 overflow-y-scroll px-5`}
      >
        <p className={`text-primary text-2xl md:text-4xl font-bold`}>
          {t("addToCategories")}
        </p>

        <Input
          label={t("nameAr")}
          labelPlacement="inside"
          dir="rtl"
          value={nameAr}
          onValueChange={setNameAr}
          className={`rounded-xl border dark:border-transparent w-full sm:w-[70%] md:w-[50%] lg:w-[30%] ${
            isArabic ? "rtl" : "ltr"
          }`}
        />

        <Input
          label={t("nameEn")}
          labelPlacement="inside"
          dir="ltr"
          value={nameEn}
          onValueChange={setNameEn}
          className={`rounded-xl border dark:border-transparent w-full sm:w-[70%] md:w-[50%] lg:w-[30%] ${
            isArabic ? "rtl" : "ltr"
          }`}
        />

        <button
          className={`btn px-4 mx-auto bg-primary my-20 shadow-Card ${
            !canSubmit
              ? "cursor-not-allowed bg-primary/50 dark:text-gray-500 text-gray-300 hover:px-4"
              : "hover:px-6"
          }`}
          disabled={!canSubmit}
          onClick={handleSubmit}
        >
          {isPosting ? (
            <span className={`flex flex-row items-center gap-1`}>
              {t("loading")} {svgLoadingWhite}
            </span>
          ) : (
            <span className={`flex flex-row items-center gap-1`}>
              {t("addToCategories")}
            </span>
          )}
        </button>
      </div>
    </>
  );
};

export default AdminAddCategory;
