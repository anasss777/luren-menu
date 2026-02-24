"use client";

import firebase from "@/firebase";
import React, { useEffect, useState } from "react";
import Card from "@/components/Card";
import { svgAddImage, svgLoadingWhite } from "@/components/svgPaths";
import { Category } from "@/types/category";
import { addProduct } from "@/utils/product";
import {
  Input,
  Select,
  Selection,
  SelectItem,
  Switch,
  Textarea,
} from "@nextui-org/react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Loading from "@/components/Common/Loading";

const AdminAddProdcut = () => {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("admin");
  const [image, setImage] = useState<File>();
  const [imageUrl, setImageUrl] = useState<string>();
  const [nameAr, setNameAr] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [selectedKeys, setSelectedKeys] = useState<Selection>(new Set());
  const [SelectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [descriptionEn, setDescriptionEn] = useState("");
  const [descriptionAr, setDescriptionAr] = useState("");
  const [price, setPrice] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [isPosting, setIsPosting] = useState(false);
  const router = useRouter();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setImageUrl(URL.createObjectURL(file));
    }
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

  // const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
  //   const categoryId = e.target.value;
  //   const selectedCategory = categories.find(
  //     (category) => category.categoryId === categoryId
  //   );
  //   setCategory(selectedCategory);
  // };

  const canSubmit =
    nameAr.length > 0 &&
    nameEn.length > 0 &&
    descriptionAr.length > 0 &&
    descriptionEn.length > 0 &&
    SelectedCategories &&
    price.length > 0
      ? true
      : false;

  if (categories.length === 0) {
    return <Loading />;
  }

  return (
    <>
      <ToastContainer />
      <div
        className={`flex flex-col justify-start items-center gap-5 w-full h-screen pt-20 px-5 overflow-y-scroll`}
      >
        <head>
          <title>{`${t("luren")} | ${t("addProduct")}`}</title>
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

        <p className={`text-primary text-2xl md:text-4xl font-bold`}>
          {t("addProduct")}
        </p>

        <div className={`vFlex md:hFlex`}>
          <div className={`vFlex gap-2`}>
            {/* Name in Arabic */}
            <Input
              label={t("nameAr")}
              labelPlacement="inside"
              dir="rtl"
              value={nameAr}
              onValueChange={setNameAr}
              className={`rounded-xl border dark:border-transparent w-full sm:w-[70%] ${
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
              className={`rounded-xl border dark:border-transparent w-full sm:w-[70%] ${
                isArabic ? "rtl" : "ltr"
              }`}
            />

            {/* Description in Arabic */}
            <Textarea
              label={t("descriptionAr")}
              labelPlacement="inside"
              dir="rtl"
              value={descriptionAr}
              onValueChange={setDescriptionAr}
              className={`rounded-xl border dark:border-transparent w-full sm:w-[70%] ${
                isArabic ? "rtl" : "ltr"
              }`}
            />

            {/* Description in Arabic */}
            <Textarea
              label={t("descriptionEn")}
              labelPlacement="inside"
              dir="ltr"
              value={descriptionEn}
              onValueChange={setDescriptionEn}
              className={`rounded-xl border dark:border-transparent w-full sm:w-[70%] ${
                isArabic ? "rtl" : "ltr"
              }`}
            />

            {/* Category */}
            <Select
              label={t("category")}
              dir={isArabic ? "rtl" : "ltr"}
              selectedKeys={selectedKeys}
              selectionMode="multiple"
              onSelectionChange={(key) => {
                setSelectedKeys(key);
                const filteredCategories = categories.filter((category) =>
                  key === "all"
                    ? true
                    : Array.from(key).includes(category.categoryId),
                );
                setSelectedCategories(filteredCategories);
              }}
              className="rounded-xl border dark:border-transparent w-full sm:w-[70%]"
            >
              {categories
                .sort((a, b) => a.rank - b.rank)
                .map((data) => (
                  <SelectItem
                    key={data.categoryId}
                    textValue={isArabic ? data.nameAr : data.nameEn}
                    className="mx-0"
                  >
                    {isArabic ? data.nameAr : data.nameEn}
                  </SelectItem>
                ))}
            </Select>

            {/* Price */}
            <Input
              label={t("price")}
              labelPlacement="inside"
              dir="ltr"
              value={price}
              onValueChange={setPrice}
              className={`rounded-xl border dark:border-transparent w-full sm:w-[70%] ${
                isArabic ? "rtl" : "ltr"
              }`}
            />

            <div className={`flex flex-row justify-center items-center gap-2`}>
              {isActive ? <p>{t("active")}</p> : <p>{t("notActive")}</p>}
              <Switch
                className="ltr"
                isSelected={isActive}
                onValueChange={setIsActive}
              ></Switch>
            </div>

            {/* Add image */}
            <button className="flex flex-col items-center justify-center cursor-default w-full">
              <label htmlFor={`imageInput`} className="cursor-pointer">
                <div
                  className={`flex flex-row justify-center items-center gap-2 bg-primary/30 dark:bg-primary/10 btn hover:px-6
                border border-primary shadow-md`}
                >
                  <span>{svgAddImage}</span>
                  <p className={`text-primary`}>{t("addImage")}</p>
                </div>
              </label>
              <input
                aria-label="tipImage"
                type="file"
                id={`imageInput`}
                accept="image/*"
                className="absolute -top-10"
                onChange={(e) => handleImageChange(e)}
              />
            </button>
          </div>

          {/* Preview */}
          <div className={`vFlex justify-start mt-20 md:mt-0 h-full`}>
            <Card
              image={imageUrl}
              nameAr={nameAr}
              nameEn={nameEn}
              descriptionAr={descriptionAr}
              descriptionEn={descriptionEn}
              categories={SelectedCategories}
              price={price}
            />
          </div>
        </div>

        {/* Submit button */}
        <button
          className={`btn px-4 mx-auto bg-primary my-7 md:my-0 shadow-Card ${
            !canSubmit
              ? "cursor-not-allowed bg-primary/50 dark:text-gray-500 text-gray-300 hover:px-4"
              : "hover:px-6"
          }`}
          disabled={!canSubmit}
          onClick={() => {
            setIsPosting(true);
            addProduct({
              image,
              nameAr,
              nameEn,
              descriptionAr,
              descriptionEn,
              categories: SelectedCategories,
              price,
              isActive,
            })
              .then(() => {
                setTimeout(() => {
                  toast.success(t("success"));
                  setIsPosting(false);
                  router.push(`/${locale}/admin/product`);
                }, 5000);
              })
              .catch(() => {
                alert(t("error"));
              });
          }}
        >
          {isPosting ? (
            <span className={`flex flex-row items-center gap-1`}>
              {t("loading")} {svgLoadingWhite}
            </span>
          ) : (
            <span className={`flex flex-row items-center gap-1`}>
              {t("submit")}
            </span>
          )}
        </button>
      </div>
    </>
  );
};

export default AdminAddProdcut;
