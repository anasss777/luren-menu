"use client";

import React, { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Menu from "./Menu";
import { svgDownGreen, svgUpGreen } from "../svgPaths";
import { convertToKebabCase } from "@/utils/common";
import { useMenu } from "@/context/MenuContext";

const NavbarElements = () => {
  const t = useTranslations("nav");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const [isMenuOpen, setMenuOpen] = useState(false);
  const { categories } = useMenu();

  const toggleMenu = () => {
    setMenuOpen(!isMenuOpen);
  };

  return (
    <div>
      <button
        id="navbarToggler"
        onClick={toggleMenu}
        className={`lg:flex flex-row justify-center items-center gap-2 rounded-lg px-3 py-1.5 ring-primary focus:ring-2 w-fit hidden
        text-primary ${
          locale === "ar" ? "right-2 lg:right-20" : "left-2 lg:left-20"
        } ${isMenuOpen && "dark:text-third"}`}
      >
        {t("categories")}
        <span>{isMenuOpen ? svgUpGreen : svgDownGreen}</span>
      </button>

      <nav
        id="navbarCollapse"
        className={`absolute top-14.5 lg:top-16 ${
          locale === "ar"
            ? "right-1 lg:right-10 xl:right-20"
            : "left-1 lg:left-10 xl:left-20"
        } ${
          isMenuOpen ? "block" : "hidden"
        } w-60 rounded-lg bg-white shadow-lg`}
      >
        <ul
          onClick={() => setMenuOpen(false)}
          className={`block flex-row justify-between border rounded-lg border-primary bg-gray-100 dark:bg-darkBg`}
        >
          <div
            className={`block py-2 px-3 ${
              locale === "ar" ? "text-right" : "text-left"
            }`}
          >
            {categories
              .sort((a, b) => a.sort_order - b.sort_order)
              .map((category, index) => (
                <Menu
                  key={index}
                  text={isArabic ? category.name_ar : category.name_en}
                  href={`/category/${convertToKebabCase(category.name_en)}`}
                />
              ))}
          </div>
        </ul>
      </nav>
    </div>
  );
};

export default NavbarElements;
