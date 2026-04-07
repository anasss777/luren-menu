"use client";

import { white, svgCloseCustom, svgLoading } from "@/components/svgPaths";
import { useEffect, useMemo, useRef, useState } from "react";
import Swal from "sweetalert2";
import Image from "next/image";
import { Reorder } from "framer-motion";
import { computeItemsOrder } from "@/utils/common";
import { useInView } from "react-intersection-observer";
import { Meal } from "@/types/meal";
import { useMenu } from "@/context/MenuContext";
import { searchMeals } from "@/utils/searchMeals";
import { reorderHerosItems } from "@/utils/product";
import { useLocale } from "next-intl";
import { useTranslations } from "use-intl";
import LoadingCard from "@/components/Common/LoadingCard";
import Heading from "@/components/Common/Heading";

export default function HeroSectionPage() {
  const t = useTranslations("admin");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Meal[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { meals, isMealsLoading } = useMenu();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const heroItems = meals.filter((meal) => meal.hero_order >= 0);
    setSelected(heroItems.sort((a, b) => a.hero_order - b.hero_order));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMealsLoading]);

  const mealsWithPhoto = meals?.filter(
    (meal) => meal.photo && meal.photo.length > 0,
  );
  const filteredItems = useMemo(() => {
    const serachedItems = searchMeals(query, mealsWithPhoto);

    return serachedItems.filter((meal) => !selected.includes(meal));
  }, [mealsWithPhoto, query, selected]);

  const addItem = async (meal: Meal) => {
    if (selected.length >= 10) {
      Swal.fire({
        width: "420px",
        position: "top-end",
        text: "Hero items should be between 3 and 10 items",
        showConfirmButton: false,
        timer: 1500,
        timerProgressBar: false,
        customClass: {
          popup: "success-toast",
        },
      });
      return;
    }

    const newSelected = [...selected, meal];
    setSelected(newSelected);
    await reorderHerosItems(computeItemsOrder(newSelected));
  };

  const removeItem = async (meal: Meal) => {
    if (selected.length < 3) {
      Swal.fire({
        width: "420px",
        position: "top-end",
        text: "Hero items should be between 3 and 10",
        showConfirmButton: false,
        timer: 1500,
        timerProgressBar: false,
        customClass: {
          popup: "success-toast",
        },
      });
      return;
    }

    const newSelected = selected.filter((i) => i !== meal);
    setSelected(newSelected);
    await reorderHerosItems(computeItemsOrder(newSelected));
  };

  const handleReorder = async (items: Meal[]) => {
    setSelected(items);
    await reorderHerosItems(computeItemsOrder(items));
  };

  // Infinite Scroll Logic
  const [visibleCount, setVisibleCount] = useState(50); // Initial number of products
  const { ref, inView } = useInView({
    triggerOnce: false, // Trigger multiple times
    rootMargin: "100px", // Load earlier before reaching the bottom
  });

  useEffect(() => {
    if (inView && visibleCount < filteredItems.length) {
      setVisibleCount((prev) => prev + 50); // Load 50 more products each time
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, filteredItems.length]);

  useEffect(() => {
    if (filteredItems.length > 50) {
      setVisibleCount(50);
    } else {
      setVisibleCount(filteredItems.length);
    }
  }, [filteredItems.length]);

  return (
    <div
      className={`vFlex justify-start gap-5 h-screen px-0 md:px-5 py-5 overflow-y-auto`}
    >
      <Heading title={t("hero")} />

      <div className={`hFlex items-start gap-4`}>
        <div ref={dropdownRef} className={`vFlex relative w-125`}>
          {/* Search bar */}
          <div className={`vFlex items-start gap-1`}>
            <p className="text-xs font-light text-gray-400 vFlex">
              Showing {filteredItems.length} of {mealsWithPhoto.length} items
            </p>
            <div className={`w-125`}>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setIsOpen(true)}
                placeholder="Search and select multiple..."
                className={`bg-white border border-gray-200 rounded-xl py-2 px-3 focus:outline-third/50 text-black w-125`}
              />
            </div>
          </div>

          {isOpen && (
            <div
              className={`vFlex justify-start h-125 overflow-y-scroll bg-gray-50 dark:bg-lightDark border rounded-md shadow-lg z-20`}
            >
              {filteredItems.slice(0, visibleCount).map((meal, index) => (
                <button
                  key={index}
                  onClick={() => addItem(meal)}
                  className={`hFlex justify-between px-2 py-2 cursor-pointer hover:bg-third/10 text-sm`}
                >
                  <div className={`hFlex justify-start gap-2`}>
                    <Image
                      src={meal?.photo ? meal?.photo : "/images/demo.png"}
                      alt={isArabic ? meal.name_ar : meal?.name_en}
                      height={35}
                      width={35}
                      className={`object-scale-down h-8.75 w-8.75 rounded-md`}
                    />

                    <div className={`vFlex text-xs items-start`}>
                      <p className={`text-third`}>
                        {meal?.categories
                          ?.map((category) =>
                            isArabic ? category.name_ar : category.name_en,
                          )
                          .join(", ")}
                      </p>

                      <p
                        className={`hFlex justify-start items-baseline gap-1 text-primary font-bold`}
                      >
                        <span>{isArabic ? meal.name_ar : meal?.name_en}</span>
                      </p>
                    </div>
                  </div>

                  {/* Price */}
                  <p
                    className={`hFlex items-baseline gap-px text-primary text-xs w-fit`}
                  >
                    <span className={`text-third font-bold`}>{meal.price}</span>
                    <span className={`text-[8px] text-gray-400`}>
                      {isArabic ? "د.ك" : "K.D"}
                    </span>
                  </p>
                </button>
              ))}

              {/* Infinite Scroll Trigger */}
              {visibleCount < filteredItems.length && (
                <div ref={ref} className="flex justify-center py-4">
                  <span>{svgLoading}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Items selected */}
        {isMealsLoading ? (
          <div className={`vFlex h-96 gap-2`}>
            <LoadingCard style={`h-20 w-full`} />
            <LoadingCard style={`h-20 w-full`} />
            <LoadingCard style={`h-20 w-full`} />
          </div>
        ) : selected.length === 0 ? (
          <div className={`vFlex h-96 text-primary/80 font-bold`}>
            There are no items on Hero section. Showing default item.
          </div>
        ) : (
          <div className={`vFlex`}>
            <p className={`text-center py-1 text-gray-400 text-xs`}>
              Selected {selected.length}
            </p>

            <div
              className={`vFlex justify-start h-[80vh] bg-white/5 border border-gray-500/20 rounded-md p-1 py-0.5 ps-3 overflow-y-scroll`}
            >
              <Reorder.Group
                values={selected}
                onReorder={handleReorder}
                style={{ width: "100%" }}
              >
                {selected?.map((meal, index) => (
                  <Reorder.Item value={meal} key={meal.id}>
                    <div
                      key={index}
                      className={`hFlex justify-between my-1.5 px-2 rounded-xl border border-third/20 bg-third/10 shadow-Card2 backdrop-blur-sm
                        cursor-move`}
                    >
                      <div className={`hFlex justify-start gap-2 py-2`}>
                        <Image
                          src={meal?.photo ? meal?.photo : "/images/demo.png"}
                          alt={isArabic ? meal.name_ar : meal?.name_en}
                          height={80}
                          width={80}
                          className={`object-scale-down rounded-md cursor-auto`}
                        />

                        <div className={`vFlex text-xs items-start gap-2`}>
                          <p className={`text-third`}>
                            {meal?.categories
                              ?.map((category) =>
                                isArabic ? category.name_ar : category.name_en,
                              )
                              .join(", ")}
                          </p>

                          <p
                            className={`hFlex justify-start items-baseline gap-1 text-primary font-bold`}
                          >
                            <span>
                              {isArabic ? meal.name_ar : meal?.name_en}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className={`hFlex justify-between w-24`}>
                        {/* Price */}
                        <p
                          className={`hFlex items-baseline gap-px text-primary text-xs w-fit`}
                        >
                          <span className={`text-third font-bold`}>
                            {meal.price}
                          </span>
                          <span className={`text-[8px] text-gray-400`}>
                            {isArabic ? "د.ك" : "K.D"}
                          </span>
                        </p>
                        <button onClick={() => removeItem(meal)}>
                          {svgCloseCustom(30, 30, "#dd3333dd", white)}
                        </button>
                      </div>
                    </div>
                  </Reorder.Item>
                ))}
              </Reorder.Group>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
