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

const AdminProductPage = () => {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("admin");
  const { categories, meals } = useMenu();
  const [searchedMeals, setSearchedMeals] = useState<Meal[]>(meals);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all"); // New state for meal filter

  useEffect(() => {
    filterMeals();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, searchTerm, filter, meals]); // Add filter to dependencies

  const filterMeals = () => {
    let filteredMeals = meals;

    if (selectedCategory) {
      // Filter meals based on the selected category
      filteredMeals = meals.filter((meal) =>
        meal.categories?.some((category) => category.id === selectedCategory),
      );
    }

    if (searchTerm) {
      filteredMeals = searchMeals(searchTerm, filteredMeals);
    }

    // Filter based on meal filter state
    if (filter === "active") {
      filteredMeals = filteredMeals.filter((meal) => meal.is_available);
    } else if (filter === "inactive") {
      filteredMeals = filteredMeals.filter((meal) => !meal.is_available);
    }

    setSearchedMeals(filteredMeals);
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleCategorySelect = (categoryId: number | null) => {
    setSelectedCategory(categoryId);
  };

  const toggleActiveMeals = (filterType: "all" | "active" | "inactive") => {
    setFilter(filterType); // Set the filter based on button click
  };

  if (meals.length === 0 || categories.length === 0) {
    return <Loading />;
  }

  return (
    <>
      <CustomHead title={t("menu")} description={t("Description")} />

      <div
        className={`flex flex-col gap-10 w-full h-screen px-5 py-5 overflow-y-auto`}
      >
        <div className={`w-full ${isArabic && "rtl"}`}>
          {/* Toggle Active/Inactive/All Meals */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-2 my-4 w-full">
            <button
              onClick={() => toggleActiveMeals("all")}
              className={`btn ${
                filter === "all"
                  ? "bg-primary scale-105 hover:bg-primary"
                  : "bg-primary/30 text-white/50 hover:bg-primary hover:scale-105 hover:text-white"
              } text-white`}
            >
              {t("showAll")}
            </button>

            <button
              onClick={() => toggleActiveMeals("active")}
              className={`btn ${
                filter === "active"
                  ? "bg-primary scale-105 hover:bg-primary"
                  : "bg-primary/30 text-white/50 hover:bg-primary hover:scale-105 hover:text-white"
              } text-white`}
            >
              {t("showActive")}
            </button>

            <button
              onClick={() => toggleActiveMeals("inactive")}
              className={`btn ${
                filter === "inactive"
                  ? "bg-primary scale-105 hover:bg-primary"
                  : "bg-primary/30 text-white/50 hover:bg-primary hover:scale-105 hover:text-white"
              } text-white`}
            >
              {t("showInactive")}
            </button>
          </div>

          <div
            className={`w-full flex flex-wrap justify-center items-center gap-2 mb-5`}
          >
            {/* All categories button */}
            <button
              className={`btn ${
                selectedCategory === null
                  ? "bg-primary scale-105 hover:bg-primary"
                  : "bg-primary/30 text-white/50 hover:bg-primary hover:scale-105 hover:text-white"
              }`}
              onClick={() => handleCategorySelect(null)}
            >
              {t("allCategories")}
            </button>

            {/* Category buttons */}
            {categories
              .sort((a, b) => a.sort_order - b.sort_order)
              .map((category) => (
                <button
                  key={category.id}
                  className={`btn ${
                    selectedCategory === category.id
                      ? "bg-primary scale-105 hover:bg-primary"
                      : "bg-primary/30 text-white/50 hover:bg-primary hover:scale-105 hover:text-white"
                  }`}
                  onClick={() => handleCategorySelect(category.id)}
                >
                  {isArabic ? category.name_ar : category.name_en}
                </button>
              ))}
          </div>

          {/* Search Bar */}
          <div className="hFlex ps-10">
            <input
              type="text"
              onChange={handleSearch}
              placeholder={t("searchProducts")}
              className={`pt-2.5 pb-2 px-5 rounded-3xl focus:outline-primary/50 min-[425px]:w-75 sm:w-1/2 lg:w-1/4 w-4/5 bg-white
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

          {/* Button to add new meal */}
          <div
            className={`w-full flex justify-center items-center md:justify-start md:items-start my-5`}
          >
            <Link
              href="/admin/product/add"
              className={`btn bg-primary flex flex-row justify-center items-center gap-3`}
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
                  <th className={`text-nowrap py-2 px-8`}>{t("status")}</th>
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
