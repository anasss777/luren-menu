"use client";

import { svgLoadingWhite } from "@/components/svgPaths";
import { useLocale, useTranslations } from "next-intl";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState, useCallback } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Category } from "@/types/category";
import Loading from "@/components/Common/Loading";
import { Input, Label } from "@heroui/react";
import CustomHead from "@/components/Common/CustomHead";
import { getCategoryById, updateCategory } from "@/utils/category";
import { useMenu } from "@/context/MenuContext";

const AdminEditCategory = () => {
  const { category } = useParams();
  const categoryId = category as string;
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("admin");
  const [currentCategory, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [nameAr, setNameAr] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  const { refreshCategories } = useMenu();
  const router = useRouter();

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const categoryData = await getCategoryById(Number(categoryId));

        if (categoryData) {
          setCategory(categoryData);
          setNameAr(categoryData.name_ar);
          setNameEn(categoryData.name_en);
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
    if (!currentCategory) return;

    setIsPosting(true);
    updateCategory({
      id: currentCategory.id,
      name_ar: nameAr,
      name_en: nameEn,
    })
      .then(async () => {
        await refreshCategories();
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentCategory, nameAr, nameEn, t, router, locale]);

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

  if (!currentCategory) {
    return <p>{t("categoryNotFound")}</p>;
  }

  return (
    <>
      <ToastContainer />

      <CustomHead title={t("EditCategory")} description={t("Description")} />

      <div
        className={`flex flex-col justify-start items-center gap-5 w-full h-screen py-10 overflow-y-scroll px-5`}
      >
        <p className={`text-primary text-2xl md:text-4xl font-bold`}>
          {t("EditCategory")}
        </p>

        {/* Name in Arabic */}
        <div className={`vFlex gap-px`}>
          <Label
            className={`hFlex justify-start sm:w-[70%] md:w-[50%] lg:w-[30%] text-third text-xs ps-2`}
          >
            {t("descriptionAr")}
          </Label>
          <Input
            placeholder={t("nameAr")}
            variant="secondary"
            dir="rtl"
            value={nameAr}
            onChange={(e) => setNameAr(e.target.value)}
            className={`rounded-xl border border-gray-300 focus:ring-primary focus:ring-1 dark:border-transparent w-full sm:w-[70%]
            md:w-[50%] lg:w-[30%] ${
              !isArabic && "text-right placeholder:text-left"
            }`}
          />
        </div>

        {/* Name in English */}
        <div className={`vFlex gap-px`}>
          <Label
            className={`hFlex justify-start sm:w-[70%] md:w-[50%] lg:w-[30%] text-third text-xs ps-2`}
          >
            {t("descriptionAr")}
          </Label>

          <Input
            placeholder={t("nameEn")}
            variant="secondary"
            dir="ltr"
            value={nameEn}
            onChange={(e) => setNameEn(e.target.value)}
            className={`rounded-xl border border-gray-300 focus:ring-primary focus:ring-1 dark:border-transparent w-full sm:w-[70%]
            md:w-[50%] lg:w-[30%] ${isArabic && "placeholder:text-right"}`}
          />
        </div>

        {/* Submit button */}
        <button
          className={`btn px-4 mx-auto bg-primary shadow-Card ${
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
