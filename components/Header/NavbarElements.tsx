"use client";

import firebase from "@/firebase";
import React, { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Menu from "./Menu";
import ThemeSwitcher from "../Common/ThemeSwitcher";
import MobileLocale from "./MobileLocale";
import { svgDownGreen, svgUpGreen } from "../svgPaths";
import { Category } from "@/types/category";
import { convertToKebabCase } from "@/utils/common";

const NavbarElements = () => {
  const t = useTranslations("nav");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  const toggleMenu = () => {
    setMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const unsubscribe = firebase
      .firestore()
      .collection("categories")
      .onSnapshot((snapshot) => {
        const newCategories: Category[] = []; // Create a new array to hold updated Categorys
        snapshot.forEach((doc) => {
          newCategories.push({
            categoryId: doc.id,
            ...doc.data(),
          } as Category);
        });

        setCategories(newCategories);
      });

    // Unsubscribe from Firestore listener when component unmounts
    return () => unsubscribe();
  }, []);

  return (
    <div>
      <button
        id="navbarToggler"
        onClick={toggleMenu}
        className={`absolute block -translate-y-1/2 rounded-lg px-3 py-[6px] ring-primary focus:ring-2 w-fit lg:hidden ${
          locale === "ar" ? "right-2 lg:right-20" : "left-2 lg:left-20"
        }`}
      >
        <span
          className={`relative my-[6px] block h-[2px] w-[30px] bg-primary ${
            isMenuOpen && "top-[7px] rotate-45"
          }`}
        ></span>
        <span
          className={`relative my-[6px] block h-[2px] w-[30px] bg-primary ${
            isMenuOpen && "opacity-0"
          }`}
        ></span>
        <span
          className={`relative my-[6px] block h-[2px] w-[30px] bg-primary ${
            isMenuOpen && "top-[-8px] -rotate-45"
          }`}
        ></span>
      </button>
      <button
        id="navbarToggler"
        onClick={toggleMenu}
        className={`absolute lg:flex flex-row justify-center items-center gap-2 -translate-y-1/2 rounded-lg px-3 py-[6px] ring-primary
          focus:ring-2 w-fit hidden text-primary ${
            locale === "ar" ? "right-2 lg:right-20" : "left-2 lg:left-20"
          } ${isMenuOpen && "dark:text-third"}`}
      >
        {t("categories")}
        <span>{isMenuOpen ? svgUpGreen : svgDownGreen}</span>
      </button>

      <nav
        id="navbarCollapse"
        className={`absolute top-[58px] lg:top-[70px] ${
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
            className={`w-full bg-gradient-to-r from-transparent via-primary to-transparent h-[1px] lg:hidden`}
          ></div>

          <div
            className={`block py-2 px-3 ${
              locale === "ar" ? "text-right" : "text-left"
            }`}
          >
            {categories
              .sort((a, b) => a.rank - b.rank)
              .map((category, index) => (
                <Menu
                  key={index}
                  text={isArabic ? category.nameAr : category.nameEn}
                  href={`/category/${convertToKebabCase(category.nameEn)}`}
                />
              ))}
          </div>
        </ul>
      </nav>
    </div>
  );
};

export default NavbarElements;
