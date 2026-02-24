/* eslint-disable @next/next/no-page-custom-font */
"use client";

import Card from "@/components/Card";
import Loading from "@/components/Common/Loading";
import { svgSearch } from "@/components/svgPaths";
import { useMenu } from "@/context/MenuContext";
import { searchProductsByName } from "@/utils/searchProducts";
import { useLocale, useTranslations } from "next-intl";
import React, { useState, useMemo, useCallback } from "react";

type Props = {
  params: { name: string };
};

const DynamicCategoryPage = ({ params }: Props) => {
  const currentCategory = params.name;
  const [searchQuery, setSearchQuery] = useState<string>("");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("admin");
  const {
    getProductsByCategory,
    getCategoryByNameEn,
    isProductsLoading,
    isCategoriesLoading,
  } = useMenu();
  const productsByCategory = getProductsByCategory(currentCategory);
  const category = getCategoryByNameEn(currentCategory);

  // Memoized searched products to avoid unnecessary recalculations
  const searchedProducts = useMemo(() => {
    return searchProductsByName(searchQuery, productsByCategory);
  }, [searchQuery, productsByCategory]);

  // Debounce search input changes
  const handleSearchChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const { value } = event.target;
      setSearchQuery(value);
    },
    [],
  );

  if (isProductsLoading || isCategoriesLoading) {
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
      <head>
        <title>{`${t("luren")} | ${
          isArabic ? category.nameAr : category.nameEn
        }`}</title>
        <meta content="width=device-width, initial-scale=1" name="viewport" />
        <meta name="description" content={t("description")} />
        <link rel="icon" href="/images/logo-icon.ico" sizes="any" as="image" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&family=Marhey:wght@300..700&family=Noto+Kufi+Arabic:wght@100..900&display=swap"
          rel="stylesheet"
        />
      </head>

      <div className={`vFlex`}>
        {/* Heading */}
        <p
          className={`flex flex-col gap-1 text-primary text-2xl md:text-4xl font-extralight`}
        >
          {isArabic ? category.nameAr : category.nameEn}
          <span
            className={`flex justify-center items-center mx-auto h-[1px] w-full bg-gradient-to-r from-transparent via-third to-transparent`}
          ></span>
        </p>

        {/* Search Bar */}
        <div className="hFlex">
          <input
            type="text"
            onChange={handleSearchChange}
            placeholder={t("searchProducts")}
            className={`pt-2.5 pb-2 px-2 rounded-3xl focus:outline-primary/50 min-[425px]:w-[300px] sm:w-1/2 lg:w-1/5 w-[80%] bg-white
            dark:bg-third/5 my-10 border dark:border-none`}
          />
          <button className="relative end-[40px] bg-primary p-[9.5px] rounded-full">
            {svgSearch}
          </button>
        </div>
      </div>

      <div
        className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-center items-center gap-10`}
      >
        {searchedProducts.map((product, index) => (
          <Card
            key={index}
            image={product.image}
            nameAr={product.nameAr}
            nameEn={product.nameEn}
            descriptionAr={product.descriptionAr}
            descriptionEn={product.descriptionEn}
            categories={product.categories}
            price={product.price}
          />
        ))}
      </div>
    </div>
  );
};

export default DynamicCategoryPage;
