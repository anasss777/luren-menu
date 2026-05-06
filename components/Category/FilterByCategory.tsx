"use client";

import { Button, Modal } from "@heroui/react";
import { useLocale, useTranslations } from "next-intl";
import React, { useState } from "react";
import { gray, svgCloseCustom, svgFilter, white } from "../svgPaths";
import { useMenu } from "@/context/MenuContext";

type Props = {
  handleCategorySelect: (categoryIds: number[]) => void;
};

const FilterByCategory = ({ handleCategorySelect }: Props) => {
  const t = useTranslations("admin");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const { categories } = useMenu();
  const currentCategories = categories.filter((c) =>
    selectedCategories.includes(c.id),
  );

  return (
    <div className={`hFlex justify-start gap-2`}>
      <Modal key="blur">
        <Modal.Trigger>
          <button
            className={`hFlex gap-2 cursor-pointer text-primary hover:opacity-70 transition-all duration-300 ease-linear`}
          >
            <span>{svgFilter}</span>
            <span>{t("filter")}</span>
          </button>
        </Modal.Trigger>

        <Modal.Backdrop variant="blur">
          <Modal.Container placement="center">
            <Modal.Dialog className="sm:max-w-90">
              <Modal.CloseTrigger />

              <Modal.Body className={`mt-5`}>
                <p className={`text-third my-2`}>{t("filterByCategories")}</p>
                <div
                  className={`vFlex items-start justify-start h-40 border p-2 rounded-md overflow-y-scroll gap-2 mb-5`}
                >
                  {/* All categories button */}
                  <button
                    className={`btn ${
                      selectedCategories.length === 0
                        ? "bg-primary scale-105 hover:bg-primary"
                        : "bg-primary/30 text-white/50 hover:bg-primary hover:scale-105 hover:text-white"
                    }`}
                    onClick={() => {
                      setSelectedCategories([]);
                      handleCategorySelect([]);
                    }}
                  >
                    {t("allCategories")}
                  </button>

                  {/* Category buttons */}
                  {categories
                    .sort((a, b) => a.sort_order - b.sort_order)
                    .map((category) => {
                      const isSelected = selectedCategories.includes(
                        category.id,
                      );

                      return (
                        <button
                          key={category.id}
                          className={`btn ${
                            isSelected
                              ? "bg-primary scale-105 hover:bg-primary"
                              : "bg-primary/30 text-white/50 hover:bg-primary hover:scale-105 hover:text-white"
                          }`}
                          onClick={() => {
                            let updated;

                            if (isSelected) {
                              updated = selectedCategories.filter(
                                (id) => id !== category.id,
                              );
                            } else {
                              updated = [...selectedCategories, category.id];
                            }

                            setSelectedCategories(updated);
                            handleCategorySelect(updated);
                          }}
                        >
                          {isArabic ? category.name_ar : category.name_en}
                        </button>
                      );
                    })}
                </div>

                <Modal.Footer>
                  <Button slot="close" className={`btn bg-third`}>
                    {t("filter")}
                  </Button>
                </Modal.Footer>
              </Modal.Body>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>

      {currentCategories.map((category) => (
        <div
          key={category.id}
          className={`hFlex gap-1 btn px-2 py-0.5 text-xs border border-primary/50 text-primary cursor-default`}
        >
          <p>{isArabic ? category.name_ar : category.name_en}</p>
          <button
            onClick={() => {
              const updated = selectedCategories.filter(
                (id) => id !== category.id,
              );
              setSelectedCategories(updated);
              handleCategorySelect(updated);
            }}
            className={`cursor-pointer`}
          >
            {svgCloseCustom(15, 15, gray, white)}
          </button>
        </div>
      ))}
    </div>
  );
};

export default FilterByCategory;
