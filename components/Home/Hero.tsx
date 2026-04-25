"use client";

import { useAuthContext } from "@/context/AuthContext";
import { useMenu } from "@/context/MenuContext";
import { useRouter } from "@/i18n/routing";
import { Meal } from "@/types/meal";
import { createCart } from "@/utils/cart";
import { getCurrentDateTime, makeLurenFancy } from "@/utils/common";
import { Button, Modal } from "@heroui/react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { svgLoadingWhiteSmall } from "../svgPaths";

const Hero = () => {
  const t = useTranslations("home");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { meals, mutateUserCart } = useMenu();
  const { authedUser } = useAuthContext();
  const [heroIndex, setHeroIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const router = useRouter();
  const heroMeals = meals
    .filter((meal) => meal.hero_order > -1)
    .sort((a, b) => a.hero_order - b.hero_order)
    .slice(0, 4);

  const firstMeal = heroMeals[heroIndex];

  const handleOrderNow = async (meal: Meal) => {
    if (authedUser) {
      setIsAdding(true);
      await createCart({
        customer_id: authedUser?.id,
        customer_username: authedUser?.username,
        meal_id: meal?.id,
        quantity: 1,
        created_at: getCurrentDateTime(),
        auth_id: authedUser?.auth_id,
      });
      await mutateUserCart();
      setIsAdding(false);
      router.push(`/${authedUser.username}/cart`);
    }
  };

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
        className="md:absolute md:top-5 w-[95%] lg:w-4/5 h-fit md:h-3/4 rounded-2xl border border-third overflow-clip flex flex-col
        md:flex-row justify-start items-start gap-5 md:gap-10 bg-third/5 pb-16 md:pb-0"
      >
        <Image
          src={firstMeal ? firstMeal.photo : "/images/luren-burger.jpg"}
          alt="Hero section image"
          height={1000}
          width={1000}
          className="w-full md:min-w-[50%] md:w-1/2 h-full min-[450px]:h-3/4 md:h-full object-cover"
        />

        <div className="vFlex gap-4 h-full md:w-1/2 w-full px-5 md:px-5 lg:px-10 dark:bg-darkBg z-10">
          <p className="text-4xl text-primary text-center">
            {isArabic ? firstMeal?.name_ar : firstMeal?.name_en}
          </p>

          <p className="text-sm md:text-lg text-third text-center">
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

            {authedUser ? (
              <button
                onClick={() => handleOrderNow(firstMeal)}
                className="hFlex gap-2 w-fit btn bg-third shadow-lg hover:bg-third/70 hover:shadow-none transition-all duration-300
                ease-linear"
              >
                {isAdding && <span>{svgLoadingWhiteSmall}</span>}
                <span>{t("orderNow")}</span>
              </button>
            ) : (
              <Modal key="blur">
                <Button
                  onClick={(e) => e.stopPropagation()}
                  className="btn bg-third shadow-lg hover:bg-third/70 hover:shadow-none transition-all duration-300 ease-linear"
                >
                  {t("orderNow")}
                </Button>

                <Modal.Backdrop variant="blur">
                  <Modal.Container placement="center">
                    <Modal.Dialog className="sm:max-w-90">
                      <Modal.CloseTrigger />

                      <Modal.Header>
                        <Modal.Heading
                          className={`text-primary text-xl font-bold text-center mt-4`}
                        >
                          {t("signInRequired")}
                        </Modal.Heading>
                      </Modal.Header>

                      <Modal.Body
                        className={`mt-5 mb-2 overflow-hidden mx-auto`}
                      >
                        <p>{t("pleaseSignIn")}</p>
                      </Modal.Body>

                      <Modal.Footer className={`mx-auto`}>
                        <Link
                          onClick={(e) => e.stopPropagation()}
                          href={`/sign-in`}
                          className={`btn bg-third`}
                        >
                          {t("signIn")}
                        </Link>
                      </Modal.Footer>
                    </Modal.Dialog>
                  </Modal.Container>
                </Modal.Backdrop>
              </Modal>
            )}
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
                  className={`absolute md:-top-4 -top-3 object-cover h-14 w-14 md:h-20 md:w-20 rounded-full shadow-Card shadow-third/30
                  border border-third ${isArabic ? "md:-right-4 -right-3" : "md:-left-4 -left-3"}`}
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
