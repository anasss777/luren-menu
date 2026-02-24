"use client";

import { useLocale } from "next-intl";
import Image from "next/image";
import Popup from "reactjs-popup";
import React, { useState } from "react";
import ProductDetails from "./ProductDetails";
import { Category } from "@/types/category";

type Props = {
  image?: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  categories?: Category[];
  price: string;
};

const Card = ({
  image,
  nameAr,
  nameEn,
  descriptionAr,
  descriptionEn,
  categories,
  price,
}: Props) => {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const [openImage, setOpenImage] = useState(false);

  return (
    <Popup
      trigger={
        <div
          className={`flex flex-col justify-start items-start gap-5 shadow-Card rounded-md overflow-hidden dark:border dark:border-primary
          sm:w-72 md:w-60 lg:w-80 sm:h-[500px] w-full h-full cursor-pointer group`}
        >
          <div className={`h-fit w-full sm:h-80 sm:w-80 overflow-hidden`}>
            <Image
              src={image || "/images/demo.png"}
              alt={""}
              height={1024}
              width={1024}
              className={`object-cover h-fit w-full sm:h-80 sm:w-80 group-hover:scale-105 transition-all duration-300 ease-linear`}
            />
          </div>
          <div
            className={`flex flex-col justify-between items-start h-40 px-6 pb-5`}
          >
            <p className={`text-third font-light -mt-3`}>
              {categories
                ?.map((category) =>
                  isArabic ? category?.nameAr : category?.nameEn,
                )
                .join(", ")}
            </p>
            <p className={`font-bold my-3`}>{isArabic ? nameAr : nameEn}</p>
            <p className={`text-gray-400`}>
              {price} {isArabic ? "د.ك" : "KWD"}
            </p>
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
