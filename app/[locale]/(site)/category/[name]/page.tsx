/* eslint-disable @next/next/no-page-custom-font */
"use client";

import Card from "@/components/Card";
import Loading from "@/components/Common/Loading";
import { svgSearch } from "@/components/svgPaths";
import firebase from "@/firebase";
import { Category } from "@/types/category";
import { Product } from "@/types/product";
import { convertToKebabCase } from "@/utils/common";
import { searchProductsByName } from "@/utils/searchProducts";
import { useLocale, useTranslations } from "next-intl";
import React, { useEffect, useState, useMemo, useCallback } from "react";

type Props = {
  params: { name: string };
};

const DynamicCategoryPage = ({ params }: Props) => {
  const currentCategory = params.name;
  const [category, setCategory] = useState<Category | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [productsByCategory, setProductsByCategory] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("admin");

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all categories and products in a single batch
        const [categoriesSnapshot, productsSnapshot] = await Promise.all([
          firebase.firestore().collection("categories").get(),
          firebase
            .firestore()
            .collection("products")
            .where("isActive", "==", true)
            .get(),
        ]);

        const newCategories: Category[] = categoriesSnapshot.docs.map(
          (doc) => ({
            categoryId: doc.id,
            ...doc.data(),
          })
        ) as Category[];

        const products: Product[] = productsSnapshot.docs.map((doc) => ({
          productId: doc.id,
          ...doc.data(),
        })) as Product[];

        setAllProducts(products);

        const categoryFiltered = newCategories.find(
          (category) => convertToKebabCase(category.nameEn) === currentCategory
        );

        if (categoryFiltered) {
          setCategory(categoryFiltered);
          // Filter products based on the selected category
          const filtered: Product[] = products.filter((product) =>
            product.categories.some(
              (category) => category.categoryId === categoryFiltered.categoryId
            )
          );
          setProductsByCategory(filtered);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [currentCategory]);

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
    []
  );

  if (!category) {
    return (
      <div
        className={`flex flex-col justify-center items-center gap-10 my-20 px-5`}
      >
        <Loading />
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col justify-center items-center gap-10 my-20 px-5`}
    >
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

      <div className={`flex flex-col justify-center items-center w-full`}>
        {/* Heading */}
        <p
          className={`flex flex-col gap-1 text-primary text-2xl md:text-4xl font-extralight`}
        >
          {isArabic ? category.nameAr : category.nameEn}
          <span
            className={`flex justify-center items-center mx-auto h-0.5 w-full bg-gradient-to-r from-transparent via-third to-transparent`}
          ></span>
        </p>

        {/* Search Bar */}
        <div className="flex flex-row items-center justify-center w-full">
          <input
            type="text"
            onChange={handleSearchChange}
            placeholder={t("searchProducts")}
            className={`py-2 px-2 rounded-s-md focus:outline-primary/70 min-[425px]:w-[300px] sm:w-1/2 lg:w-1/5 w-[80%] bg-white dark:bg-third/5 shadow-Card my-10 border dark:border-none`}
          />
          <button className="bg-primary p-[11.5px] rounded-e-md">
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
