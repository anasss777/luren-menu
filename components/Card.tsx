"use client";

import { useLocale } from "next-intl";
import Image from "next/image";
import Popup from "reactjs-popup";
import React, { useState } from "react";
import ProductDetails from "./ProductDetails";
import { Category } from "@/types/category";
import AddToCart from "./Cart/AddToCart";
import { usePathname } from "next/navigation";

type Props = {
  meal_id: number;
  image?: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  categories?: Category[];
  price: string;
};

const Card = ({
  meal_id,
  image,
  nameAr,
  nameEn,
  descriptionAr,
  descriptionEn,
  categories,
  price,
}: Props) => {
  const currentPage = usePathname();
  const locale = useLocale();
  const isArabic = locale === "ar";
  const [openImage, setOpenImage] = useState(false);
  const shortName = isArabic
    ? nameAr.length < 40
      ? nameAr
      : `${nameAr.slice(0, 40)}...`
    : nameEn.length < 40
      ? nameEn
      : `${nameEn.slice(0, 40)}...`;

  const isMenuPage = currentPage === `/${locale}/menu`;

  return (
    <Popup
      trigger={
        <div
          className={`vFlex justify-start items-start gap-5 shadow-Card rounded-md overflow-hidden dark:border dark:border-primary
          lg:w-80 sm:h-125 w-full h-full cursor-pointer group`}
        >
          <div className="flex w-full justify-center">
            <div className={`h-fit w-full sm:h-80 sm:w-80 overflow-hidden`}>
              <Image
                unoptimized
                src={image || "/images/demo.png"}
                alt={""}
                height={1024}
                width={1024}
                className={`object-cover h-50 w-full sm:h-80 sm:w-80 group-hover:scale-105 transition-all duration-300 ease-linear`}
              />
            </div>
          </div>
          <div className={`vFlex justify-between items-start h-42 px-3 pb-3`}>
            <div className={`vFlex justify-start items-start gap-1`}>
              <p className={`text-third font-light -mt-3`}>
                {categories
                  ?.map((category) =>
                    isArabic ? category?.name_ar : category?.name_en,
                  )
                  .join(", ")}
              </p>
              <p className={`font-bold text-primary`}>{shortName}</p>
            </div>
            <div className={`hFlex justify-between`}>
              <p className={`text-gray-400`}>
                {price} {isArabic ? "د.ك" : "KWD"}
              </p>

              {!isMenuPage && <AddToCart meal_id={meal_id} />}
            </div>
          </div>
        </div>
      }
      open={openImage}
      onOpen={() => setOpenImage(!openImage)}
      modal
      nested
      lockScroll
      overlayStyle={{
        background: "#000000cc",
      }}
      contentStyle={{
        width: "90%",
      }}
    >
      <ProductDetails
        openImage={openImage}
        setOpenImage={setOpenImage}
        meal_id={meal_id}
        image={image}
        nameAr={nameAr}
        nameEn={nameEn}
        descriptionAr={descriptionAr}
        descriptionEn={descriptionEn}
        categories={categories}
        price={price}
      />
    </Popup>
  );
};

export default Card;
