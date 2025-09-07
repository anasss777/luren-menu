import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";
import { createSharedPathnamesNavigation } from "next-intl/navigation";
const locales = ["ar", "en"];
const { Link } = createSharedPathnamesNavigation({ locales });

const TopCategories = () => {
  const t = useTranslations("home");
  const locale = useLocale();

  const categoriesData = [
    {
      title: t("coldCaffeine"),
      link: "/category/cold-caffeine",
      imgSrc: "/images/special-ice-luren.jpg",
    },
    {
      title: t("mainCourse"),
      link: "/category/main-course",
      imgSrc: "/images/chicken-machboos.jpg",
    },
    {
      title: t("desserts"),
      link: "/category/desserts",
      imgSrc: "/images/tiramisu.jpg",
    },
  ];

  return (
    <div className="flex flex-col justify-center items-center gap-16 w-full h-full md:h-screen py-20 md:py-0 px-5 sm:px-20 md:px-10 lg:px-32">
      <p className="text-third text-2xl md:text-4xl font-bold">
        {t("exploreMenu")}
      </p>

      <div className="flex flex-col md:flex-row justify-center items-center w-full">
        {categoriesData.map((category, index) => (
          <div
            key={index}
            className="relative h-fit w-full md:h-full md:w-1/3 overflow-hidden"
          >
            {/* Link wrapping the image */}
            <Link href={category.link} locale={locale} className="block group">
              {/* Category title overlay */}
              <div
                className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-40 flex justify-center items-center text-white
              text-lg md:text-2xl font-bold transition-opacity duration-300 group-hover:opacity-100 opacity-0 z-10"
              >
                {category.title}
              </div>

              <Image
                src={category.imgSrc || "/images/demo.png"}
                alt={category.title}
                height={1024}
                width={1024}
                className="object-cover h-fit w-full sm:h-full transition-all duration-300 ease-linear grayscale-[20%] hover:scale-[1.03]
                hover:grayscale-0"
              />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopCategories;
