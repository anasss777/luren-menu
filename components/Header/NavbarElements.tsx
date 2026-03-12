"use client";

import React, { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Menu from "./Menu";
import ThemeSwitcher from "../Common/ThemeSwitcher";
import MobileLocale from "./MobileLocale";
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
        className={`absolute block -translate-y-1/2 rounded-lg px-3 py-1.5 ring-primary focus:ring-2 w-fit lg:hidden ${
          locale === "ar" ? "right-2 lg:right-20" : "left-2 lg:left-20"
        }`}
      >
        <span
          className={`relative my-1.5 block h-0.5 w-7.5 bg-primary ${
            isMenuOpen && "top-1.75 rotate-45"
          }`}
        ></span>
        <span
          className={`relative my-1.5 block h-0.5 w-7.5 bg-primary ${
            isMenuOpen && "opacity-0"
          }`}
        ></span>
        <span
          className={`relative my-1.5 block h-0.5 w-7.5 bg-primary ${
            isMenuOpen && "-top-2 -rotate-45"
          }`}
        ></span>
      </button>
      <button
        id="navbarToggler"
        onClick={toggleMenu}
        className={`absolute lg:flex flex-row justify-center items-center gap-2 -translate-y-1/2 rounded-lg px-3 py-1.5 ring-primary
          focus:ring-2 w-fit hidden text-primary ${
            locale === "ar" ? "right-2 lg:right-20" : "left-2 lg:left-20"
          } ${isMenuOpen && "dark:text-third"}`}
      >
        {t("categories")}
        <span>{isMenuOpen ? svgUpGreen : svgDownGreen}</span>
      </button>

      <nav
        id="navbarCollapse"
        className={`absolute top-14.5 lg:top-17.5 ${
          locale === "ar" ? "right-1 lg:right-20" : "left-1 lg:left-20"
        } ${
          isMenuOpen ? "block" : "hidden"
        } w-60 rounded-lg bg-white shadow-lg`}
      >
        <ul
          onClick={() => setMenuOpen(false)}
          className={`block flex-row justify-between border rounded-lg border-primary bg-gray-100 dark:bg-darkBg`}
        >
          <div
            className={`flex flex-row justify-center items-center gap-2 w-full lg:hidden my-2`}
          >
            <ThemeSwitcher />
            <MobileLocale />
          </div>

          <div
            className={`w-full bg-linear-to-r from-transparent via-primary to-transparent h-px lg:hidden`}
          ></div>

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
