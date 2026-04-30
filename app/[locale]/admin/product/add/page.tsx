"use client";

import React, { useState } from "react";
import Card from "@/components/Card";
import { svgAddImage, svgLoadingWhite } from "@/components/svgPaths";
import { Category } from "@/types/category";
import { createMeal } from "@/utils/product";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import Loading from "@/components/Common/Loading";
import { Input, TextArea, Select, ListBox, Label, toast } from "@heroui/react";
import type { Key } from "@heroui/react";
import CustomHead from "@/components/Common/CustomHead";
import { useMenu } from "@/context/MenuContext";
import { getCurrentDateTime } from "@/utils/common";

const AdminAddProdcut = () => {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("admin");
  const [image, setImage] = useState<File>();
  const [imageUrl, setImageUrl] = useState<string>();
  const [nameAr, setNameAr] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [selectedKeys, setSelectedKeys] = useState<Key[]>([]);
  const [SelectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [descriptionEn, setDescriptionEn] = useState("");
  const [descriptionAr, setDescriptionAr] = useState("");
  const [price, setPrice] = useState("");
  const [availability, setAvailability] = useState<string[]>([
    "restaurant",
    "online",
  ]);
  const router = useRouter();
  const { categories, refreshMeals } = useMenu();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setImageUrl(URL.createObjectURL(file));
    }
  };

  // const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
  //   const id = e.target.value;
  //   const selectedCategory = categories.find(
  //     (category) => category.id === id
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
      <CustomHead title={t("addProduct")} description={t("description")} />

      <div
        className={`vFlex justify-between gap-5 h-screen py-10 px-5 overflow-y-scroll`}
      >
        <p className={`text-primary text-2xl md:text-4xl font-bold`}>
          {t("addProduct")}
        </p>

        <div className={`vFlex md:hFlex`}>
          <div className={`vFlex gap-2`}>
            {/* Name in Arabic */}
            <div className={`vFlex gap-px`}>
              <Label
                className={`hFlex justify-start sm:w-[70%] text-third text-xs ps-2`}
              >
                {t("descriptionAr")}
              </Label>
              <Input
                placeholder={t("nameAr")}
                variant="secondary"
                dir="rtl"
                value={nameAr}
                onChange={(e) => setNameAr(e.target.value)}
                className={`rounded-xl border border-gray-300 focus:ring-primary focus:ring-1 dark:border-transparent w-full sm:w-[70%] ${
                  !isArabic && "text-right placeholder:text-left"
                }`}
              />
            </div>

            {/* Description in Arabic */}
            <div className={`vFlex gap-px`}>
              <Label
                className={`hFlex justify-start sm:w-[70%] text-third text-xs ps-2`}
              >
                {t("descriptionAr")}
              </Label>
              <TextArea
                placeholder={t("descriptionAr")}
                variant="secondary"
                rows={3}
                dir="rtl"
                value={descriptionAr}
                onChange={(e) => setDescriptionAr(e.target.value)}
                className={`rounded-xl border border-gray-300 focus:ring-primary focus:ring-1 dark:border-transparent w-full sm:w-[70%]
                resize-none ${!isArabic && "text-right placeholder:text-left"}`}
              />
            </div>

            {/* Name in English */}
            <div className={`vFlex gap-px`}>
              <Label
                className={`hFlex justify-start sm:w-[70%] text-third text-xs ps-2`}
              >
                {t("descriptionAr")}
              </Label>
              <Input
                placeholder={t("nameEn")}
                variant="secondary"
                value={nameEn}
                dir="ltr"
                onChange={(e) => setNameEn(e.target.value)}
                className={`rounded-xl border border-gray-300 focus:ring-primary focus:ring-1 dark:border-transparent w-full sm:w-[70%] ${
                  isArabic && "placeholder:text-right"
                }`}
              />
            </div>

            {/* Description in Arabic */}
            <div className={`vFlex gap-px`}>
              <Label
                className={`hFlex justify-start sm:w-[70%] text-third text-xs ps-2`}
              >
                {t("descriptionAr")}
              </Label>
              <TextArea
                placeholder={t("descriptionEn")}
                variant="secondary"
                rows={3}
                dir="ltr"
                value={descriptionEn}
                onChange={(e) => setDescriptionEn(e.target.value)}
                className={`rounded-xl border border-gray-300 focus:ring-primary focus:ring-1 dark:border-transparent w-full sm:w-[70%]
                resize-none ${isArabic && "placeholder:text-right"}`}
              />
            </div>

            {/* Category */}
            <div className={`vFlex gap-px`}>
              <Label
                className={`hFlex justify-start sm:w-[70%] text-third text-xs ps-2`}
              >
                {t("descriptionAr")}
              </Label>
              <Select
                placeholder={t("category")}
                variant="secondary"
                dir={isArabic ? "rtl" : "ltr"}
                selectionMode="multiple"
                value={selectedKeys}
                onChange={(keys) => {
                  const values = keys as Key[];
                  setSelectedKeys(values);

                  const filteredCategories = categories.filter((category) =>
                    values.includes(category.id),
                  );

                  setSelectedCategories(filteredCategories);
                }}
                className="w-full sm:w-[70%] border border-gray-300 focus:ring-primary focus:ring-1 rounded-xl"
              >
                <Select.Trigger>
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>

                <Select.Popover
                  className={`rounded-2xl p-1 shadow-2xl ${isArabic ? "rtl" : "ltr"}`}
                >
                  <ListBox
                    className="max-h-60 overflow-auto"
                    selectionMode="multiple"
                  >
                    {categories
                      .sort((a, b) => a.sort_order - b.sort_order)
                      .map((data) => (
                        <ListBox.Item
                          key={data.id}
                          id={data.id}
                          textValue={isArabic ? data.name_ar : data.name_en}
                        >
                          {isArabic ? data.name_ar : data.name_en}
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      ))}
                  </ListBox>
                </Select.Popover>
              </Select>
            </div>

            {/* Price */}
            <div className={`vFlex gap-px`}>
              <Label
                className={`hFlex justify-start sm:w-[70%] text-third text-xs ps-2`}
              >
                {t("descriptionAr")}
              </Label>
              <Input
                placeholder={t("price")}
                variant="secondary"
                dir="ltr"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className={`rounded-xl border border-gray-300 focus:ring-primary focus:ring-1 dark:border-transparent w-full sm:w-[70%] ${
                  isArabic ? "rtl" : "ltr"
                }`}
              />
            </div>

            {/* Availability */}
            <div className={`hFlex gap-2`}>
              <p className={`text-third`}>{t("availability")}:</p>

              <button
                className={`btn ${availability.includes("restaurant") ? "bg-primary" : "bg-gray-400 opacity-50"}`}
                onClick={() => {
                  let newAvailability = availability;

                  if (availability.includes("restaurant")) {
                    newAvailability = availability.filter(
                      (a) => a !== "restaurant",
                    );
                  } else {
                    newAvailability = [...newAvailability, "restaurant"];
                  }

                  setAvailability(newAvailability);
                }}
              >
                {t("restaurant")}
              </button>

              <button
                className={`btn ${availability.includes("online") ? "bg-primary" : "bg-gray-400 opacity-50"}`}
                onClick={() => {
                  let newAvailability = availability;

                  if (availability.includes("online")) {
                    newAvailability = availability.filter(
                      (a) => a !== "online",
                    );
                  } else {
                    newAvailability = [...newAvailability, "online"];
                  }

                  setAvailability(newAvailability);
                }}
              >
                {t("online")}
              </button>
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
              meal_id={-1}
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
          className={`btn px-4 mx-auto bg-primary my-7 md:my-0 ${
            !canSubmit
              ? "cursor-not-allowed bg-primary/50 dark:text-gray-500 text-gray-300 hover:px-4"
              : "hover:bg-primary/70"
          }`}
          disabled={!canSubmit}
          onClick={async () => {
            toast.promise(
              createMeal(
                {
                  name_ar: nameAr,
                  name_en: nameEn,
                  description_ar: descriptionAr,
                  description_en: descriptionEn,
                  photo: imageUrl || "",
                  categories: SelectedCategories,
                  price,
                  discount: 0,
                  hero_order: -1,
                  availability: availability.join(", "),
                  created_at: getCurrentDateTime(),
                },
                SelectedCategories.map((c) => c.id),
                image,
              ).then(async () => {
                await refreshMeals();
                router.push(`/${locale}/admin/product`);
              }),
              {
                loading: t("loading"),
                success: t("success"),
                error: t("error"),
              },
            );
          }}
        >
          {t("submit")}
        </button>
      </div>
    </>
  );
};

export default AdminAddProdcut;
