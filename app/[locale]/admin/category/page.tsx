"use client";

import firebase from "@/firebase";
import { useLocale, useTranslations } from "next-intl";
import React, { useEffect, useState } from "react";
import { createSharedPathnamesNavigation } from "next-intl/navigation";
import {
  svgAdd,
  svgDelete,
  svgDown,
  svgEdit,
  svgLoadingWhite,
  svgSetting,
  svgUp,
} from "@/components/svgPaths";
import { Category } from "@/types/category";
import { deleteCategory, EditCategories } from "@/utils/category";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Swal from "sweetalert2";
import Loading from "@/components/Common/Loading";
const locales = ["ar", "en"];
const { Link } = createSharedPathnamesNavigation({ locales });

const AdminCategorytPage = () => {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("admin");
  const [categories, setCategories] = useState<Category[]>([]);
  const [isReordering, setIsReordering] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [isOrdering, setIsOrdering] = useState(true);

  const updateRank = (currentRank: number, newRank: number) => {
    setIsReordering(true);
    const updatedCategories = categories.map((category) => {
      if (category.rank === currentRank) {
        return { ...category, rank: newRank };
      } else if (category.rank >= newRank && category.rank < currentRank) {
        return { ...category, rank: category.rank + 1 };
      } else if (category.rank <= newRank && category.rank > currentRank) {
        return { ...category, rank: category.rank - 1 };
      }
      return category;
    });
    setCategories(updatedCategories);
  };

  const handleDeleteCategory = (category: Category) => {
    Swal.fire({
      title: t("sure"),
      text: t("deleteProductWarning"),
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#4682b4",
      cancelButtonText: t("cancel"),
      confirmButtonText: t("yesDelete"),
    }).then((result) => {
      if (result.isConfirmed) {
        deleteCategory(category);
        toast.success(t("productDeleted"));
      }
    });
  };

  useEffect(() => {
    const unsubscribe = firebase
      .firestore()
      .collection("categories")
      .onSnapshot((snapshot) => {
        const newCategories: Category[] = []; // Create a new array to hold updated categories
        snapshot?.forEach((doc) => {
          newCategories.push({
            categoryId: doc.id,
            ...doc.data(),
          } as Category);
        });

        setCategories(newCategories);
      });

    // Unsubscribe from Firestore listener when component unmounts
    return () => unsubscribe();
  }, []);

  if (categories.length === 0) {
    return <Loading />;
  }

  return (
    <>
      <ToastContainer />
      <div
        className={`flex flex-col gap-10 w-full h-screen px-5 py-5 overflow-y-auto`}
      >
        <head>
          <title>{`${t("luren")} | ${t("categories")}`}</title>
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

        {/* Button to add new Category */}
        <div
          className={`w-full flex justify-center items-center md:justify-start md:items-start`}
        >
          <Link
            href="/admin/category/add"
            locale={locale}
            className={`btn bg-primary flex flex-row justify-center items-center gap-3`}
          >
            <span>{svgAdd}</span> {t("addToCategories")}
          </Link>
        </div>

        <div className={`w-full ${isArabic && "rtl"}`}>
          <div className={`flex justify-end items-end gap-3 w-full`}>
            {/* Ordering button */}
            <button
              onClick={() => setIsOrdering(true)}
              className={`btn flex flex-row justify-center px-3 items-center gap-2 ${
                isOrdering
                  ? "bg-primary scale-105 hover:bg-primary"
                  : "bg-primary/30 hover:bg-primary hover:scale-105"
              }`}
            >
              <div className={`flex flex-row justify-center items-center`}>
                <span>{svgUp}</span>
                <span>{svgDown}</span>
              </div>
              {t("ordering")}
            </button>

            {/* Setting Button */}
            <button
              onClick={() => setIsOrdering(false)}
              className={`btn flex flex-row justify-center px-3 items-center gap-2 ${
                !isOrdering
                  ? "bg-primary scale-105 hover:bg-primary"
                  : "bg-primary/30 hover:bg-primary hover:scale-105"
              }`}
            >
              <span>{svgSetting}</span>
              {t("setting")}
            </button>
          </div>

          {/* Categories list */}
          {categories
            .sort((a, b) => a.rank - b.rank)
            .map((category, index) => (
              <div
                key={index}
                className={`btn border border-primary shadow-lg text-primary dark:text-third w-full my-2 flex flex-row
                justify-between items-center h-10`}
              >
                {/* Rank and name */}
                <div className={`flex flex-row justify-start gap-5`}>
                  <p>{category.rank}</p>
                  <p>{isArabic ? category.nameAr : category.nameEn}</p>
                </div>

                {/* Ordering or Settings */}
                {isOrdering ? (
                  <div className={`flex flex-row justify-end gap-2`}>
                    <button
                      className={`bg-primary p-2 rounded-full hover:bg-primary/50 ${
                        category.rank === 1 && "hidden"
                      }`}
                      onClick={() =>
                        updateRank(category.rank, category.rank - 1)
                      }
                    >
                      {svgUp}
                    </button>
                    <button
                      className={`bg-primary p-2 rounded-full hover:bg-primary/50 ${
                        category.rank === categories.length && "hidden"
                      }`}
                      onClick={() =>
                        updateRank(category.rank, category.rank + 1)
                      }
                    >
                      {svgDown}
                    </button>
                  </div>
                ) : (
                  <div className={`flex flex-row justify-end gap-2`}>
                    <Link
                      href={`/admin/category/edit/${category.categoryId}`}
                      locale={locale}
                      className={`bg-primary/20 border border-primary p-1 rounded-md`}
                    >
                      {svgEdit}
                    </Link>

                    <button
                      onClick={() => handleDeleteCategory(category)}
                      className={`bg-primary/20 border border-primary p-1 rounded-md`}
                    >
                      {svgDelete}
                    </button>
                  </div>
                )}
              </div>
            ))}

          <div className={`flex justify-center items-center mt-10 w-full`}>
            {isReordering && (
              <button
                onClick={() => {
                  setIsPosting(true);
                  EditCategories(categories)
                    .then(() => {
                      toast.success(t("saveSuccess"));
                      setTimeout(() => {
                        setIsPosting(false);
                        setIsReordering(false);
                      }, 1000);
                    })
                    .catch(() => {
                      alert(t("error"));
                    });
                }}
                className={`btn bg-primary hover:px-6`}
              >
                {isPosting ? (
                  <span className={`flex flex-row items-center gap-1`}>
                    {t("save")} {svgLoadingWhite}
                  </span>
                ) : (
                  <span className={`flex flex-row items-center gap-1`}>
                    {t("reorder")}
                  </span>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminCategorytPage;
