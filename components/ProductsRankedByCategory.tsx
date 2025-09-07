"use client";

import Card from "@/components/Card";
import React, { useEffect, useState, useMemo } from "react";
import firebase from "@/firebase";
import { Product } from "@/types/product";
import { searchByCategory } from "@/utils/searchByCategory";
import { Category } from "@/types/category";
import { useLocale } from "next-intl";
import { createSharedPathnamesNavigation } from "next-intl/navigation";
import { convertToKebabCase } from "@/utils/common";
import Image from "next/image";
import Loading from "./Common/Loading";

const locales = ["ar", "en"];
const { Link } = createSharedPathnamesNavigation({ locales });

type ProductRank = {
  rank: number;
  products: Product[];
  link: string;
  categoryNameEn: string;
  categoryNameAr: string;
};

const ProductsRankedByCategory = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isProductsLoading, setIsProductsLoading] = useState(true);
  const locale = useLocale();
  const isArabic = locale === "ar";

  useEffect(() => {
    const unsubscribeCategories = firebase
      .firestore()
      .collection("categories")
      .onSnapshot((snapshot) => {
        const newCategories: Category[] = snapshot.docs.map(
          (doc) =>
            ({
              categoryId: doc.id,
              ...doc.data(),
            } as Category)
        );

        setCategories(newCategories);
      });

    const unsubscribeProducts = firebase
      .firestore()
      .collection("products")
      .where("isActive", "==", true) // Filter only active products
      .onSnapshot((snapshot) => {
        const newProducts: Product[] = snapshot.docs.map(
          (doc) =>
            ({
              productId: doc.id,
              ...doc.data(),
            } as Product)
        );

        setAllProducts(newProducts);
        setIsProductsLoading(false);
      });

    return () => {
      unsubscribeCategories();
      unsubscribeProducts();
    };
  }, []);

  // Memoize categorized products to avoid unnecessary recalculations
  const categorizedProducts = useMemo(() => {
    return categories
      .map((category) => {
        const productsByCategory = searchByCategory(
          category.nameEn,
          allProducts
        );
        if (productsByCategory.length > 0) {
          return {
            rank: category.rank,
            products: productsByCategory,
            link: convertToKebabCase(category.nameEn),
            categoryNameEn: category.nameEn,
            categoryNameAr: category.nameAr,
          };
        }
        return null;
      })
      .filter((category) => category !== null) as ProductRank[];
  }, [categories, allProducts]);

  // Sort the valid categorized products by rank
  const sortedProducts = useMemo(() => {
    return categorizedProducts.sort((a, b) => a.rank - b.rank);
  }, [categorizedProducts]);

  if (isProductsLoading) {
    return <Loading />;
  }

  return (
    <div className={`flex flex-col justify-center items-center gap-14 w-full`}>
      {sortedProducts.map((item, index) => (
        <div
          key={index}
          className={`flex flex-col justify-center items-center gap-10`}
        >
          {item.link && (
            <div className={`flex justify-start items-start w-full`}>
              <Link
                href={`/category/${item.link}`}
                locale={locale}
                className={`text-primary text-2xl md:text-4xl font-extralight p-2 cursor-pointer hover:ps-3 border-b border-transparent
                  hover:border-b-third transition-all duration-300 ease-linear ${
                    isArabic
                      ? "border-r-2 border-r-third"
                      : "border-l-2 border-l-third"
                  }`}
              >
                {isArabic ? item.categoryNameAr : item.categoryNameEn}
              </Link>
            </div>
          )}

          <div
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-center items-center gap-10`}
          >
            {item.products.map((product, index) => (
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
      ))}
    </div>
  );
};

export default ProductsRankedByCategory;
