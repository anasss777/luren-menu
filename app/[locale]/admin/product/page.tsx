"use client";

import firebase from "@/firebase";
import { useLocale, useTranslations } from "next-intl";
import React, { useEffect, useState } from "react";
import { createSharedPathnamesNavigation } from "next-intl/navigation";
import { svgAdd, svgSearch } from "@/components/svgPaths";
import { Product } from "@/types/product";
import { Category } from "@/types/category";
import ProductsRow from "@/components/Admin/ProductsRow";
import { searchProductsByName } from "@/utils/searchProducts";
import Loading from "@/components/Common/Loading";

const locales = ["ar", "en"];
const { Link } = createSharedPathnamesNavigation({ locales });

const AdminProductPage = () => {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("admin");
  const [products, setProducts] = useState<Product[]>([]);
  const [searchedProducts, setSearchedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all"); // New state for product filter

  useEffect(() => {
    // Load all categories
    firebase
      .firestore()
      .collection("categories")
      .get()
      .then((snapshot) => {
        const newCategories: Category[] = snapshot.docs.map(
          (doc) => ({ categoryId: doc.id, ...doc.data() } as Category)
        );
        setCategories(newCategories);
      })
      .catch((error) => {
        console.error("Error fetching categories: ", error);
      });

    // Load all products once
    firebase
      .firestore()
      .collection("products")
      .get()
      .then((snapshot) => {
        const newProducts: Product[] = snapshot.docs.map(
          (doc) => ({ productId: doc.id, ...doc.data() } as Product)
        );
        setProducts(newProducts);
        setSearchedProducts(newProducts);
      })
      .catch((error) => {
        console.error("Error fetching products: ", error);
      });
  }, []);

  useEffect(() => {
    filterProducts();
  }, [selectedCategory, searchTerm, filter]); // Add filter to dependencies

  const filterProducts = () => {
    let filteredProducts = products;

    if (selectedCategory) {
      // Filter products based on the selected category
      filteredProducts = products.filter((product) =>
        product.categories.some(
          (category) => category.categoryId === selectedCategory
        )
      );
    }

    if (searchTerm) {
      filteredProducts = searchProductsByName(searchTerm, filteredProducts);
    }

    // Filter based on product filter state
    if (filter === "active") {
      filteredProducts = filteredProducts.filter((product) => product.isActive);
    } else if (filter === "inactive") {
      filteredProducts = filteredProducts.filter(
        (product) => !product.isActive
      );
    }

    setSearchedProducts(filteredProducts);
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleCategorySelect = (categoryId: string | null) => {
    setSelectedCategory(categoryId);
  };

  const toggleActiveProducts = (filterType: "all" | "active" | "inactive") => {
    setFilter(filterType); // Set the filter based on button click
  };

  if (products.length === 0 || categories.length === 0) {
    return <Loading />;
  }

  return (
    <div
      className={`flex flex-col gap-10 w-full h-screen px-5 py-5 overflow-y-auto`}
    >
      <head>
        <title>{`${t("luren")} | ${t("menu")}`}</title>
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

      <div className={`w-full ${isArabic && "rtl"}`}>
        {/* Toggle Active/Inactive/All Products */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-2 my-4 w-full">
          <button
            onClick={() => toggleActiveProducts("all")}
            className={`btn ${
              filter === "all"
                ? "bg-primary scale-105 hover:bg-primary"
                : "bg-primary/30 text-opacity-50 hover:bg-primary hover:scale-105 hover:text-white"
            } text-white`}
          >
            {t("showAll")}
          </button>

          <button
            onClick={() => toggleActiveProducts("active")}
            className={`btn ${
              filter === "active"
                ? "bg-primary scale-105 hover:bg-primary"
                : "bg-primary/30 text-opacity-50 hover:bg-primary hover:scale-105 hover:text-white"
            } text-white`}
          >
            {t("showActive")}
          </button>

          <button
            onClick={() => toggleActiveProducts("inactive")}
            className={`btn ${
              filter === "inactive"
                ? "bg-primary scale-105 hover:bg-primary"
                : "bg-primary/30 text-opacity-50 hover:bg-primary hover:scale-105 hover:text-white"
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
                : "bg-primary/30 text-opacity-50 hover:bg-primary hover:scale-105 hover:text-white"
            }`}
            onClick={() => handleCategorySelect(null)}
          >
            {t("allCategories")}
          </button>

          {/* Category buttons */}
          {categories
            .sort((a, b) => a.rank - b.rank)
            .map((category) => (
              <button
                key={category.categoryId}
                className={`btn ${
                  selectedCategory === category.categoryId
                    ? "bg-primary scale-105 hover:bg-primary"
                    : "bg-primary/30 text-opacity-50 hover:bg-primary hover:scale-105 hover:text-white"
                }`}
                onClick={() => handleCategorySelect(category.categoryId)}
              >
                {isArabic ? category.nameAr : category.nameEn}
              </button>
            ))}
        </div>

        {/* Search Bar */}
        <div className="flex flex-row items-center justify-center w-full mt-10">
          <input
            type="text"
            onChange={handleSearch}
            placeholder={t("searchProducts")}
            className={`py-2 px-2 rounded-s-md focus:outline-primary/70 min-[425px]:w-[300px] sm:w-1/2 lg:w-1/5 w-[80%] bg-white
          dark:bg-third/5 shadow-Card border dark:border-none`}
          />
          <button className="bg-primary p-[11.5px] rounded-e-md">
            {svgSearch}
          </button>
        </div>

        <div className="flex flex-row items-center justify-center w-full mt-2 mb-10 text-third">
          <p>
            {searchedProducts.length} {t("productOf")} {products.length}
          </p>
        </div>

        {/* Button to add new Product */}
        <div
          className={`w-full flex justify-center items-center md:justify-start md:items-start mb-5 mt-20`}
        >
          <Link
            href="/admin/product/add"
            locale={locale}
            className={`btn bg-primary flex flex-row justify-center items-center gap-3`}
          >
            <span>{svgAdd}</span> {t("add")}
          </Link>
        </div>

        {/* Products List */}
        <div className={`w-full overflow-auto`}>
          <table className={`w-full`}>
            <tbody>
              {/* Heading */}
              <tr
                className={`bg-primary shadow-Card2 py-2 px-5 rounded-full text-white`}
              >
                <th
                  className={`py-2 px-5 ${
                    isArabic ? "rounded-r-md" : "rounded-l-md"
                  }`}
                >
                  {t("image")}
                </th>
                <th className={`p-2`}>{t("name")}</th>
                <th className={`p-2`}>{t("category")}</th>
                <th className={`p-2`}>{t("description")}</th>
                <th className={`p-2`}>{t("date")}</th>
                <th className={`py-2 px-8`}>{t("status")}</th>
                <th
                  className={`py-2 px-5 ${
                    isArabic ? "rounded-l-md" : "rounded-r-md"
                  }`}
                >
                  {t("manage")}
                </th>
              </tr>

              {/* Products */}
              {searchedProducts
                .sort((a, b) => b.createdAt.seconds - a.createdAt.seconds)
                .map((product, index) => (
                  <ProductsRow key={index} product={product} />
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminProductPage;
