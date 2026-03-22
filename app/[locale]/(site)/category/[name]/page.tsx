/* eslint-disable @next/next/no-page-custom-font */
"use client";

import Card from "@/components/Card";
import CustomHead from "@/components/Common/CustomHead";
import Loading from "@/components/Common/Loading";
import { svgSearch } from "@/components/svgPaths";
import { useMenu } from "@/context/MenuContext";
import { searchMeals } from "@/utils/searchMeals";
import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import React, { useState, useMemo, useCallback } from "react";

const DynamicCategoryPage = () => {
  const { name } = useParams();
  const currentCategory = name as string;
  const [searchQuery, setSearchQuery] = useState<string>("");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("admin");
  const {
    getMealsByCategory,
    getCategoryByNameEn,
    isMealsLoading,
    isCategoriesLoading,
  } = useMenu();
  const productsByCategory = getMealsByCategory(currentCategory);
  const category = getCategoryByNameEn(currentCategory);

  // Memoized searched products to avoid unnecessary recalculations
  const searchedMeals = useMemo(() => {
    return searchMeals(searchQuery, productsByCategory);
  }, [searchQuery, productsByCategory]);

  // Debounce search input changes
  const handleSearchChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const { value } = event.target;
      setSearchQuery(value);
    },
    [],
  );

  if (isMealsLoading || isCategoriesLoading) {
    return <Loading />;
  }

  if (!category) {
    return (
      <div className={`vFlex gap-10 my-20 px-5`}>
        <span className={`text-xl text-primary font-bold`}>
          {t("noProductForCategory")}
        </span>
        <span className={`text-xl text-third font-light`}>
          {currentCategory}
        </span>
      </div>
    );
  }

  return (
    <div className={`vFlex gap-10 my-20 px-5`}>
      <CustomHead
        title={`${isArabic ? category.name_ar : category.name_en}`}
        description={t("Description")}
      />

      <div className={`vFlex`}>
        {/* Heading */}
        <p
          className={`flex flex-col gap-1 text-primary text-2xl md:text-4xl font-extralight`}
        >
          {isArabic ? category.name_ar : category.name_en}
          <span
            className={`flex justify-center items-center mx-auto h-px w-full bg-linear-to-r from-transparent via-third to-transparent`}
          ></span>
        </p>

        {/* Search Bar */}
        <div className="hFlex ps-10">
          <input
            type="text"
            onChange={handleSearchChange}
            placeholder={t("searchProducts")}
            className={`pt-2.5 pb-2 px-5 rounded-3xl focus:outline-primary/50 min-[425px]:w-75 sm:w-1/2 lg:w-1/4 w-4/5 bg-white
            dark:bg-third/5 my-10 border dark:border-none`}
          />
          <button className="relative inset-e-10 bg-primary p-[9.5px] rounded-full">
            {svgSearch}
          </button>
        </div>
      </div>

      <div
        className={`grid grid-cols-2 md:grid-cols-3 justify-center items-center gap-y-4 gap-x-2 lg:gap-4 xl:gap-10 w-full lg:w-fit`}
      >
        {searchedMeals.map((meal, index) => (
          <Card
            key={index}
            meal_id={meal.id}
            image={meal.photo}
            nameAr={meal.name_ar}
            nameEn={meal.name_en}
            descriptionAr={meal.description_ar}
            descriptionEn={meal.description_en}
            categories={meal.categories}
            price={meal.price}
          />
        ))}
      </div>
    </div>
  );
};

export default DynamicCategoryPage;
