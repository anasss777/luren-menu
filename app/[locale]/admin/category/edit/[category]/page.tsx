"use client";

import firebase from "@/firebase";
import { svgLoadingWhite } from "@/components/svgPaths";
import { Input } from "@nextui-org/react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import React, { useEffect, useState, useCallback } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Category } from "@/types/category";
import { EditCategory } from "@/utils/category";
import Loading from "@/components/Common/Loading";

type Props = {
  params: { category: string };
};

const AdminEditCategory = ({ params }: Props) => {
  const categoryId = params.category;
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("admin");
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [nameAr, setNameAr] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const doc = await firebase
          .firestore()
          .collection("categories")
          .doc(categoryId)
          .get();

        if (doc.exists) {
          const categoryData = doc.data() as Category;
          setCategory(categoryData);
          setNameAr(categoryData.nameAr);
          setNameEn(categoryData.nameEn);
        } else {
          toast.error(t("categoryNotFound"));
        }
      } catch (error) {
        console.error("Error fetching category:", error);
        toast.error(t("errorFetchingCategory"));
      } finally {
        setLoading(false);
      }
    };

    fetchCategory();
  }, [categoryId, t]);

  const canSubmit = nameAr.trim().length > 0 && nameEn.trim().length > 0;

  const handleSubmit = useCallback(() => {
    if (!category) return;

    setIsPosting(true);
    EditCategory({
      categoryId: category.categoryId,
      nameAr,
      nameEn,
    })
      .then(() => {
        toast.success(t("editSuccess"));
        setTimeout(() => {
          setIsPosting(false);
          router.push(`/${locale}/admin/category`);
        }, 1500);
      })
      .catch(() => {
        toast.error(t("error"));
        setIsPosting(false);
      });
  }, [category, nameAr, nameEn, t, router, locale]);

  if (loading) {
    return (
      <div
        className={`flex flex-col justify-center items-center pb-20 pt-10 px-2 md:px-10 lg:px-20 ${
          isArabic ? "rtl" : ""
        }`}
      >
        <Loading />
      </div>
    );
  }

  if (!category) {
    return <p>{t("categoryNotFound")}</p>;
  }

  return (
    <>
      <ToastContainer />
      <div
        className={`flex flex-col justify-start items-center gap-5 w-full h-screen pt-20 overflow-y-scroll px-5`}
      >
        <head>
          <title>{`${t("luren")} | ${t("EditCategory")}`}</title>
          <meta content="width=device-width, initial-scale=1" name="viewport" />
          <meta name="description" content={t("description")} />
          <link
            rel="icon"
            href="/images/logo-icon.ico"
            sizes="any"
            as="image"
          />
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

        <p className={`text-primary text-2xl md:text-4xl font-bold`}>
          {t("EditCategory")}
        </p>

        {/* Name in Arabic */}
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

        {/* Name in English */}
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

        {/* Submit button */}
        <button
          className={`btn px-4 mx-auto bg-primary my-20 shadow-Card ${
            !canSubmit
              ? "cursor-not-allowed bg-primary/50 dark:text-gray-500 text-gray-300 hover:px-4"
              : "hover:px-6"
          }`}
          disabled={!canSubmit || isPosting}
          onClick={handleSubmit}
        >
          {isPosting ? (
            <span className={`flex flex-row items-center gap-1`}>
              {t("editing")} {svgLoadingWhite}
            </span>
          ) : (
            <span className={`flex flex-row items-center gap-1`}>
              {t("edit")}
            </span>
          )}
        </button>
      </div>
    </>
  );
};

export default AdminEditCategory;
