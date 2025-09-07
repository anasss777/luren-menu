import React from "react";
import { svgClose } from "./svgPaths";
import Image from "next/image";
import { useLocale } from "next-intl";
import { Category } from "@/types/category";

type Props = {
  openImage: boolean;
  setOpenImage: React.Dispatch<React.SetStateAction<boolean>>;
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

  return (
    <div
      className={`flex flex-col justify-start items-center gap-1 bg-secondary dark:bg-darkBg m-5 rounded-lg overflow-y-auto h-fit
        w-fit mx-auto`}
    >
      <button
        className={`absolute top-0 lg:right-10 -right-3 z-10 bg-[#ff0000] rounded-full w-[30px] h-[30px]`}
        onClick={() => setOpenImage(!openImage)}
      >
        {svgClose}
      </button>

      <div
        className={`flex flex-col lg:flex-row justify-center items-center gap-10`}
      >
        <Image
          src={image || "/images/demo.png"}
          alt={""}
          height={1024}
          width={1024}
          className={`object-cover lg:h-fit lg:w-[40vw] h-fit min-[430px]:h-[50vh] w-full`}
        />

        <div
          className={`flex flex-col justify-start items-start w-full lg:w-[40vw] h-[35vh] px-6 py-5 overflow-y-scroll`}
        >
          <p className={`text-third font-light mb-3 -mt-3`}>
            {categories
              ?.map((category) =>
                isArabic ? category?.nameAr : category?.nameEn
              )
              .join(", ")}
          </p>
          <p className={`font-bold`}>{isArabic ? nameAr : nameEn}</p>
          <p className={`my-10`}>{isArabic ? descriptionAr : descriptionEn}</p>
          <p className={`text-gray-400`}>
            {price} {isArabic ? "د.ك" : "KWD"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
