"use client";

import Card from "@/components/Card";
import React, { useMemo } from "react";
import { Product } from "@/types/product";
import { searchByCategory } from "@/utils/searchByCategory";
import { useLocale, useTranslations } from "next-intl";
import { createSharedPathnamesNavigation } from "next-intl/navigation";
import { convertToKebabCase } from "@/utils/common";
import Loading from "./Common/Loading";
import { useMenu } from "@/context/MenuContext";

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
  const t = useTranslations("home");
  const { categories, products, isProductsLoading } = useMenu();
  const locale = useLocale();
  const isArabic = locale === "ar";

  const categorizedProducts = useMemo(() => {
    return categories
      .map((category) => {
        const productsByCategory = searchByCategory(
          category.nameEn,
          products.filter((p) => p.isActive),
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
  }, [categories, products]);

  // Sort the valid categorized products by rank
  const sortedProducts = useMemo(() => {
    return categorizedProducts.sort((a, b) => a.rank - b.rank);
  }, [categorizedProducts]);

  const emptyCategories = categorizedProducts
    .filter((cp) => cp.products.length > 0)
    .map((c) => c.categoryNameEn);

  if (isProductsLoading) {
    return <Loading />;
  }

  return (
    <div className={`vFlex gap-4 lg:gap-10`}>
      <p className="text-third text-2xl md:text-4xl font-bold">
        {t("allCategories")}
      </p>

      <div
        className={`sticky top-14 md:top-20 vFlex gap-2 py-2 bg-thirdLight mb-10 z-10`}
      >
        <div
          className={`hFlex justify-start gap-2 p-1 w-[90%] lg:w-4/5 overflow-x-scroll invisible-scrollbar`}
        >
          {categories
            .filter((c) => emptyCategories.includes(c.nameEn))
            .sort((a, b) => a.rank - b.rank)
            .map((c, index) => (
              <Link href={`#${c.rank}`} key={index} className={`btn bg-third`}>
                <p className={`whitespace-nowrap`}>
                  {isArabic ? c.nameAr : c.nameEn}
                </p>
              </Link>
            ))}
        </div>
      </div>

      {sortedProducts.map((item, index) => (
        <div
          id={item.rank.toString()}
          key={index}
          className={`vFlex gap-4 px-3`}
        >
          {item.link && (
            <div
              className={`flex justify-start items-start w-4/5 md:w-[640px] lg:w-[960px] xl:w-[1040px]`}
            >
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
            className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 justify-center items-center gap-4 lg:gap-4 xl:gap-10`}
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
