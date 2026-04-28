"use client";

import { useLocale, useTranslations } from "next-intl";
import React, { useEffect, useState } from "react";
import { svgAdd, svgSearch } from "@/components/svgPaths";
import Loading from "@/components/Common/Loading";
import { Link } from "@/i18n/routing";
import CustomHead from "@/components/Common/CustomHead";
import { searchMeals } from "@/utils/searchMeals";
import { useMenu } from "@/context/MenuContext";
import { Meal } from "@/types/meal";
import MealsRow from "@/components/Admin/ProductsRow";
import FilterByCategory from "@/components/Category/FilterByCategory";
import Heading from "@/components/Common/Heading";

const AdminProductPage = () => {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("admin");
  const { categories, meals } = useMenu();
  const [searchedMeals, setSearchedMeals] = useState<Meal[]>(meals);
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [availability, setAvailability] = useState<string[]>([
    "restaurant",
    "online",
  ]);

  useEffect(() => {
    filterMeals();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategories, searchTerm, availability, meals]);

  const filterMeals = () => {
    let filteredMeals = meals;

    if (selectedCategories.length > 0) {
      filteredMeals = meals.filter((meal) =>
        meal.categories?.some((category) =>
          selectedCategories.includes(category.id),
        ),
      );
    }

    if (searchTerm) {
      filteredMeals = searchMeals(searchTerm, filteredMeals);
    }

    // Filter based on meal filter state
    if (availability.length > 0) {
      const fm = filteredMeals.filter((meal) =>
        availability.includes(meal.availability.split(", ")[0]),
      );
      const fm2 = filteredMeals.filter((meal) =>
        availability.includes(meal.availability.split(", ")[1]),
      );

      if (fm.length > 0) {
        filteredMeals = fm;
      }

      if (fm2.length > 0) {
        filteredMeals = fm2;
      }
    }

    setSearchedMeals(filteredMeals);
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleCategorySelect = (categoryIds: number[]) => {
    setSelectedCategories(categoryIds);
  };

  if (meals.length === 0 || categories.length === 0) {
    return <Loading />;
  }

  return (
    <>
      <CustomHead title={t("menu")} description={t("Description")} />

      <div
        className={`flex flex-col w-full h-screen px-5 py-5 overflow-y-auto`}
      >
        <Heading title={t("menu")} />

        <div className={`w-full mt-4 ${isArabic && "rtl"}`}>
          {/* Search Bar */}
          <div className="hFlex ps-10">
            <input
              type="text"
              onChange={handleSearch}
              placeholder={t("searchProducts")}
              className={`pt-2.5 pb-2 px-5 rounded-3xl focus:outline-primary/50 min-[425px]:w-75 sm:w-1/2 lg:w-1/3 w-4/5 bg-white
            dark:bg-third/5 border dark:border-none`}
            />
            <button className="relative inset-e-10 bg-primary p-[9.5px] rounded-full">
              {svgSearch}
            </button>
          </div>
          <div className="vFlex mb-px text-xs text-third">
            <p>
              {searchedMeals.length} {t("productOf")} {meals.length}
            </p>
          </div>

          {/* Button to add new meal and filters */}
          <div className={`vFlex items-start gap-2 mt-5 mb-2`}>
            <FilterByCategory handleCategorySelect={handleCategorySelect} />

            {/* Availability Filter */}
            <div className="hFlex justify-start gap-2">
              {/* RESTAURANT */}
              <button
                className={`btn text-[10px] ${
                  availability.includes("restaurant")
                    ? "bg-primary"
                    : "bg-gray-400 opacity-50"
                }`}
                onClick={() => {
                  setAvailability((prev) =>
                    prev.includes("restaurant")
                      ? prev.filter((a) => a !== "restaurant")
                      : [...prev, "restaurant"],
                  );
                }}
              >
                {t("restaurant")}
              </button>

              {/* ONLINE */}
              <button
                className={`btn text-[10px] ${
                  availability.includes("online")
                    ? "bg-primary"
                    : "bg-gray-400 opacity-50"
                }`}
                onClick={() => {
                  setAvailability((prev) =>
                    prev.includes("online")
                      ? prev.filter((a) => a !== "online")
                      : [...prev, "online"],
                  );
                }}
              >
                {t("online")}
              </button>
            </div>

            <Link
              href="/admin/product/add"
              className={`btn bg-primary flex flex-row justify-center items-center gap-3 mt-2`}
            >
              <span>{svgAdd}</span> {t("addProduct")}
            </Link>
          </div>

          {/* Meals List */}
          <div className={`w-full overflow-auto rounded-md`}>
            <table className={`w-full`}>
              <tbody
                className={`bg-third/5 border border-primary/50 rounded-md`}
              >
                {/* Heading */}
                <tr
                  className={`bg-primary shadow-Card2 py-2 px-5 rounded-full text-white`}
                >
                  <th
                    className={`py-2 px-5 rounded-b-none! ${
                      isArabic ? "rounded-r-md" : "rounded-l-md"
                    }`}
                  >
                    {t("image")}
                  </th>
                  <th className={`text-nowrap p-2`}>{t("name")}</th>
                  <th className={`text-nowrap p-2`}>{t("category")}</th>
                  <th className={`text-nowrap p-2`}>{t("description")}</th>
                  <th className={`text-nowrap p-2`}>{t("date")}</th>
                  <th className={`text-nowrap p-2`}>{t("price")}</th>
                  <th className={`text-nowrap p-2`}>{t("availability")}</th>
                  <th
                    className={`py-2 px-5 rounded-b-none! ${
                      isArabic ? "rounded-l-md" : "rounded-r-md"
                    }`}
                  >
                    {t("manage")}
                  </th>
                </tr>

                {/* Meals */}
                {searchedMeals
                  .sort((a, b) => b.created_at.localeCompare(a.created_at))
                  .map((meal, index) => (
                    <MealsRow key={index} meal={meal} />
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminProductPage;
