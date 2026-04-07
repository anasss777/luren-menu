"use client";

import { useMenu } from "@/context/MenuContext";
import { makeLurenFancy } from "@/utils/common";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";

const Hero = () => {
  const t = useTranslations("home");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { meals } = useMenu();
  const [heroIndex, setHeroIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const heroMeals = meals
    .filter((meal) => meal.hero_order > -1)
    .sort((a, b) => a.hero_order - b.hero_order)
    .slice(0, 4);

  const firstMeal = heroMeals[heroIndex];

  useEffect(() => {
    if (isPaused || heroMeals.length === 0) return;

    const timer = setTimeout(() => {
      setHeroIndex((prev) => (prev + 1 === heroMeals.length ? 0 : prev + 1));
    }, 5000);

    return () => clearTimeout(timer);
  }, [heroIndex, heroMeals.length, isPaused]);

  return (
    <div
      className="vFlex relative w-full h-full md:h-[90vh] pt-4 pb-20 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="md:absolute md:top-5 w-[95%] md:w-3/4 h-fit md:h-3/4 rounded-2xl border border-third overflow-clip flex flex-col
        md:flex-row justify-start items-start gap-5 md:gap-20 bg-third/5 pb-16 md:pb-0"
      >
        <Image
          src={firstMeal ? firstMeal.photo : "/images/luren-burger.jpg"}
          alt="Hero section image"
          height={1000}
          width={1000}
          className="w-full md:min-w-[50%] md:w-1/2 h-full min-[450px]:h-3/4 md:h-full object-cover"
        />

        <div className="vFlex gap-4 h-full md:w-1/2 w-full px-5 md:px-0 dark:bg-darkBg z-10">
          <p className="text-4xl text-primary text-center">
            {isArabic ? firstMeal?.name_ar : firstMeal?.name_en}
          </p>

          <p className="text-2xl text-primary text-center">
            {makeLurenFancy(
              isArabic
                ? firstMeal?.description_ar || t("tagline")
                : firstMeal?.description_en || t("tagline"),
            )}
          </p>

          <div className={`vFlex gap-1`}>
            {/* Price */}
            <p className={`hFlex flex-wrap items-baseline gap-px text-`}>
              <span className={`text-primary font-bold`}>
                {firstMeal?.price}
              </span>
              <span className={`text-[8px] md:text-[10px] text-third`}>
                {isArabic ? "د.ك" : "K.D"}
              </span>
            </p>

            <button className="btn bg-third shadow-lg hover:bg-third/70 hover:shadow-none transition-all duration-300 ease-linear">
              {t("orderNow")}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`absolute left-1 bottom-6 md:left-0 md:bottom-14 hFlex gap-4 md:gap-6`}
      >
        {heroMeals
          .filter((m) => m.id !== firstMeal.id)
          .map((meal) => {
            const mealName = isArabic ? meal.name_ar : meal.name_en;

            return (
              <div
                key={meal.id}
                onClick={() => setHeroIndex(meal.hero_order)}
                className={`relative cursor-pointer`}
              >
                <Image
                  src={meal.photo}
                  alt={mealName}
                  height={256}
                  width={256}
                  className={`absolute md:-top-4 md:-left-4 -top-3 -left-3 object-cover h-14 w-14 md:h-20 md:w-20 rounded-full shadow-Card
                  shadow-third/30 border border-third`}
                />

                <div
                  className={`vFlex justify-around items-start px-2 bg-secondary border border-third h-24 w-24 md:h-32 md:w-32
                  rounded-3xl`}
                >
                  {/* Price */}
                  <p
                    className={`hFlex flex-wrap items-baseline justify-end gap-px text-[10px] md:text-sm`}
                  >
                    <span className={`text-primary font-bold`}>
                      {meal.price}
                    </span>
                    <span className={`text-[8px] md:text-[10px] text-third`}>
                      {isArabic ? "د.ك" : "K.D"}
                    </span>
                  </p>

                  {/* Name */}
                  <p
                    className={`text-[10px] md:text-xs text-third font-bold h-1/3`}
                  >
                    {mealName.length > 25
                      ? `${mealName.slice(0, 25)}...`
                      : mealName}
                  </p>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Hero;
