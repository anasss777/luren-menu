"use client";

import Card from "@/components/Card";
import React, { useCallback, useMemo, useState } from "react";
import { searchByCategory } from "@/utils/searchByCategory";
import { useLocale, useTranslations } from "next-intl";
import { convertToKebabCase } from "@/utils/common";
import Loading from "./Common/Loading";
import { useMenu } from "@/context/MenuContext";
import { Link } from "@/i18n/routing";
import { Meal } from "@/types/meal";
import { svgSearch } from "./svgPaths";
import { searchMeals } from "@/utils/searchMeals";

type MealRank = {
  sort_order: number;
  meals: Meal[];
  link: string;
  categoryNameEn: string;
  categoryNameAr: string;
};

type Props = {
  isMenuPage?: boolean;
};

const ProductsRankedByCategory = ({ isMenuPage }: Props) => {
  const t = useTranslations("home");
  const { categories, meals, isMealsLoading } = useMenu();
  const locale = useLocale();
  const isArabic = locale === "ar";
  const [searchTerm, setSearchTerm] = useState<string>("");

  const handleSearchChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const { value } = event.target;
      setSearchTerm(value);
    },
    [],
  );

  const categorizedProducts = useMemo(() => {
    return categories
      .map((category) => {
        const availabilityFilter = isMenuPage ? "restaurant" : "online";

        const mealsByCategory = searchByCategory(
          category.name_en,
          meals.filter((p) => p.availability.includes(availabilityFilter)),
        );
        const searchedMeals = searchMeals(
          searchTerm,
          mealsByCategory,
          isMenuPage ? isMenuPage : false,
        );

        if (searchedMeals.length > 0) {
          return {
            sort_order: category.sort_order,
            meals: searchedMeals,
            link: convertToKebabCase(category.name_en),
            categoryNameEn: category.name_en,
            categoryNameAr: category.name_ar,
          };
        }
        return null;
      })
      .filter((category) => category !== null) as MealRank[];
  }, [categories, isMenuPage, meals, searchTerm]);

  // Sort the valid categorized meals by sort_order
  const sortedMeals = useMemo(() => {
    return categorizedProducts.sort((a, b) => a.sort_order - b.sort_order);
  }, [categorizedProducts]);

  const nonEmptyCategories = categorizedProducts
    .filter((cp) => cp.meals.length > 0)
    .map((c) => c.categoryNameEn);

  if (isMealsLoading) {
    return <Loading />;
  }

  return (
    <div className={`vFlex gap-4 lg:gap-10`}>
      {!isMenuPage && (
        <p
          id="categories"
          className="text-third text-2xl md:text-4xl font-bold"
        >
          {t("allCategories")}
        </p>
      )}

      <div
        className={`sticky top-14 md:top-20 vFlex gap-2 py-2 bg-thirdLight mb-10 z-10`}
      >
        <div
          className={`hFlex justify-start gap-2 p-1 w-full sm:w-[97%] lg:w-4/5 overflow-x-scroll invisible-scrollbar`}
        >
          {categories
            .filter((c) => nonEmptyCategories.includes(c.name_en))
            .sort((a, b) => a.sort_order - b.sort_order)
            .map((c, index) => (
              <Link
                href={`#${c.sort_order}`}
                key={index}
                className={`btn bg-third`}
              >
                <p className={`whitespace-nowrap`}>
                  {isArabic ? c.name_ar : c.name_en}
                </p>
              </Link>
            ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="hFlex ps-10">
        <input
          type="text"
          onChange={handleSearchChange}
          placeholder={t("searchProducts")}
          className={`pt-2.5 pb-2 px-5 rounded-3xl focus:outline-primary/50 min-[425px]:w-75 sm:w-1/2 lg:w-1/4 w-4/5 bg-white
          dark:bg-third/5 border dark:border-none`}
        />
        <button className="relative inset-e-10 bg-primary p-[9.5px] rounded-full">
          {svgSearch}
        </button>
      </div>

      {sortedMeals.map((meal, index) => (
        <div
          id={meal.sort_order.toString()}
          key={index}
          className={`vFlex gap-4 px-3`}
        >
          {meal.link && (
            <div
              className={`flex justify-start items-start w-full sm:w-[90%] md:w-full lg:w-240 xl:w-260`}
            >
              <Link
                href={`/category/${meal.link}`}
                locale={locale}
                className={`text-primary text-2xl md:text-4xl font-extralight p-2 cursor-pointer hover:ps-3 border-b border-transparent
                  hover:text-third hover:border-b-third transition-all duration-300 ease-linear ${
                    isArabic
                      ? "border-r-2 border-r-third"
                      : "border-l-2 border-l-third"
                  }`}
              >
                {isArabic ? meal.categoryNameAr : meal.categoryNameEn}
              </Link>
            </div>
          )}

          <div
            className={`grid grid-cols-2 md:grid-cols-3 justify-center items-center gap-y-4 gap-x-2 lg:gap-4 xl:gap-10 w-full lg:w-fit`}
          >
            {meal.meals.map((meal, index) => (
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
      ))}
    </div>
  );
};

export default ProductsRankedByCategory;
