"use client";

import React, { useEffect, useState } from "react";
import { svgClose } from "./svgPaths";
import Image from "next/image";
import { useLocale } from "next-intl";
import { Category } from "@/types/category";
import AddToCart from "./Cart/AddToCart";
import { usePathname } from "next/navigation";
import { useAuthContext } from "@/context/AuthContext";

type Props = {
  openImage: boolean;
  setOpenImage: React.Dispatch<React.SetStateAction<boolean>>;
  meal_id: number;
  image?: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  categories?: Category[];
  price: string;
};

const ProductDetails = ({
  openImage,
  setOpenImage,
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

  const isMenuPage = currentPage === `/${locale}/menu`;
  const [windowWidth, setWindowWidth] = useState(0);
  const { user } = useAuthContext();

  useEffect(() => {
    const updateWidth = () => {
      const width = window.innerWidth;
      setWindowWidth(width);
    };

    updateWidth(); // Set initial value
    window.addEventListener("resize", updateWidth); // Update on resize

    return () => window.removeEventListener("resize", updateWidth); // Cleanup
  }, []);

  return (
    <div
      className={`flex flex-col justify-start items-center gap-1 bg-gray-50 dark:bg-darkBg m-5 rounded-lg overflow-y-auto h-fit
        w-fit mx-auto`}
    >
      {windowWidth < 1024 && (
        <button
          className={`absolute top-0 lg:right-10 -right-3 z-10 bg-[#ff0000] rounded-full w-7.5 h-7.5 cursor-pointer`}
          onClick={() => setOpenImage(!openImage)}
        >
          {svgClose}
        </button>
      )}

      <div
        className={`flex flex-col lg:flex-row justify-center items-center gap-10`}
      >
        <Image
          unoptimized
          src={image || "/images/demo.png"}
          alt={""}
          height={1024}
          width={1024}
          className={`object-cover lg:w-[40vw] h-fit lg:h-[90vh] min-[430px]:h-[50vh] w-full`}
        />

        <div
          className={`relative flex flex-col justify-center items-start w-full lg:w-[20vw] h-fit lg:h-[90vh] px-6 py-5 overflow-y-scroll`}
        >
          {windowWidth >= 1024 && (
            <button
              className={`absolute top-3 bg-[#ff0000] rounded-full w-7.5 h-7.5 cursor-pointer ${isArabic ? "left-0" : "right-0"}`}
              onClick={() => setOpenImage(!openImage)}
            >
              {svgClose}
            </button>
          )}

          <p className={`text-third font-light mb-3 -mt-3`}>
            {categories
              ?.map((category) =>
                isArabic ? category?.name_ar : category?.name_en,
              )
              .join(", ")}
          </p>
          <p className={`font-bold`}>{isArabic ? nameAr : nameEn}</p>
          <p className={`my-10`}>{isArabic ? descriptionAr : descriptionEn}</p>

          <div className={`hFlex lg:justify-start justify-between gap-8`}>
            <p className={`text-gray-400`}>
              {price} {isArabic ? "د.ك" : "KWD"}
            </p>

            {!isMenuPage && <AddToCart meal_id={meal_id} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
