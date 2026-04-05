"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import {
  svgCart2,
  svgCartBig,
  svgDeleteWhiteSmall,
  svgEmptyCartMid,
  svgLoadingWhiteSmall,
  svgNoImage,
} from "../svgPaths";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { clearCart, deleteCartItem } from "@/utils/cart";
import { useMenu } from "@/context/MenuContext";
import { useAuthContext } from "@/context/AuthContext";
import AddToCart from "./AddToCart";

const CartOnHeader = () => {
  const t = useTranslations("header");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const { cartItems, refreshUserCartItems } = useMenu();
  const { authedUser } = useAuthContext();

  const cartRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cartRef.current && !cartRef.current.contains(event.target as Node)) {
        setIsCartOpen(false);
      }
    };

    if (isCartOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isCartOpen]);

  const debounce = (func: Function, delay: number) => {
    let timeoutId: ReturnType<typeof setTimeout>;

    return (...args: any[]) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func(...args);
      }, delay);
    };
  };

  useEffect(() => {
    if (cartItems && cartItems.length > 0) {
      debounce(() => refreshUserCartItems(), 500); // Debounce with a delay of 500ms
    }
  }, [cartItems, refreshUserCartItems]);

  return (
    <>
      <div
        ref={cartRef}
        className={`relative cursor-pointer p-1 bg-primary/10 hover:bg-primary/20 border border-primary/20 rounded-lg transition-all
        duration-300 ease-linear`}
      >
        <span
          className={`absolute -top-2 text-xs text-white bg-third rounded-full min-w-4 min-h-4 flex items-center
            justify-center px-1 ${isArabic ? "-left-2" : "-right-2"}`}
        >
          {cartItems?.length ?? 0}
        </span>
        <span onClick={() => setIsCartOpen(!isCartOpen)}>{svgCartBig}</span>

        {cartItems && cartItems.length > 0 ? (
          <div
            className={`border border-gray-200 dark:border-gray-500/50 w-[90vw] lg:w-125 rounded-md  transition-[top]
              duration-500 bg-white dark:bg-lightDark absolute shadow-lg h-auto max-h-96 overflow-auto no-scrollbar ${
                isCartOpen
                  ? "visible top-10 opacity-100 scale-100"
                  : "invisible top-4 opacity-0 scale-0"
              } ${
                locale === "ar" ? "-left-2 lg:left-0" : "-right-2 lg:right-0"
              }}`}
          >
            {cartItems
              ?.sort((a, b) => a.created_at.localeCompare(b.created_at))
              .map((cartItem, index) => (
                <div
                  key={index}
                  className={`hFlex py-1 px-2 active:bg-gray-500/5 active:dark:bg-white/5 hover:bg-gray-500/5 hover:dark:bg-white/5`}
                >
                  <Link
                    href={`/${authedUser?.username}/cart`}
                    onClick={() => setIsCartOpen(!isCartOpen)}
                    className={`hFlex`}
                  >
                    {/* Product Photo */}
                    <div className={`w-16 pe-2`}>
                      {cartItem?.photo && cartItem?.photo.startsWith("http") ? (
                        <Image
                          unoptimized
                          src={cartItem?.photo}
                          alt={cartItem?.meal_name_en}
                          height={500}
                          width={500}
                          className={`object-scale-down h-fit w-12.5 rounded-md`}
                        />
                      ) : cartItem?.photo &&
                        cartItem?.photo.startsWith("http") ? (
                        <Image
                          unoptimized
                          src={cartItem?.photo}
                          alt={cartItem?.meal_name_en}
                          height={500}
                          width={500}
                          className={`object-scale-down h-fit w-12.5 rounded-md`}
                        />
                      ) : (
                        <span
                          className={`flex justify-center items-center h-12.5 w-12.5`}
                        >
                          {svgNoImage}
                        </span>
                      )}
                    </div>

                    {/* Product Name */}
                    <p
                      className={`hFlex justify-start text-xs text-gray-400 text-start py-3`}
                    >
                      {isArabic
                        ? cartItem?.meal_name_ar
                        : cartItem?.meal_name_en}
                    </p>

                    {/* Product Price */}
                    <p
                      className={`hFlex gap-0.5 items-baseline w-fit px-1.5 text-sm text-gray-400 whitespace-nowrap`}
                    >
                      <span>{cartItem?.quantity}</span> x{" "}
                      <span className={`text-third font-bold`}>
                        {cartItem?.price}
                      </span>
                      <span className={`text-[10px]`}>
                        {isArabic ? "د.ك" : "K.D"}
                      </span>
                    </p>

                    <AddToCart meal_id={cartItem.meal_id} />
                  </Link>

                  {/* Delete button */}
                  <button
                    onClick={async () => {
                      setCurrentIndex(index);
                      if (cartItems.length === 1 && authedUser) {
                        await clearCart(authedUser?.id, authedUser?.auth_id);
                        await refreshUserCartItems();
                      }
                      await deleteCartItem(
                        cartItem?.id,
                        authedUser?.auth_id || "",
                      ).then(async () => {
                        await refreshUserCartItems();
                      });
                      setCurrentIndex(null);
                    }}
                    className={`btn2 p-1 bg-third/80 border-third/80 hover:rounded-full ms-2`}
                  >
                    {currentIndex === index
                      ? svgLoadingWhiteSmall
                      : svgDeleteWhiteSmall}
                  </button>
                </div>
              ))}

            <span
              className={`hFlex h-px! bg-linear-to-l from-gray-50/5 via-gray-200 dark:via-gray-200/20 to-gray-50/5`}
            ></span>

            <div className={`sticky bottom-0 bg-white dark:bg-lightDark`}>
              {/* Go to cart button */}
              <Link
                onClick={() => setIsCartOpen(!isCartOpen)}
                href={`/${authedUser?.username}/cart`}
                className={`hFlex gap-2 text-center text-primary p-2 hover:underline hover:bg-gray-500/5 hover:dark:bg-white/5
                active:bg-gray-500/5 active:dark:bg-white/5`}
              >
                <span>{svgCart2}</span>
                {t("goToCart")}
              </Link>
            </div>
          </div>
        ) : (
          <div
            className={`border border-gray-200 dark:border-gray-500/50 w-[90vw] lg:w-96 rounded-md px-2 transition-[top] duration-500
            bg-white dark:bg-lightDark absolute shadow-lg vFlex gap-5 h-60 ${
              isCartOpen
                ? "visible top-10 opacity-100 scale-100"
                : "invisible top-4 opacity-0 scale-0"
            } ${
              locale === "ar" ? "-left-2 lg:left-0" : "-right-2 lg:right-0"
            }}`}
          >
            <span className="scale-75 md:scale-100!">{svgEmptyCartMid}</span>
            <p className={`text-xl opacity-60 font-extralight`}>
              {t("cartempty")}
            </p>

            <Link
              href={`/used-products`}
              onClick={() => setIsCartOpen(!isCartOpen)}
              className={`btn2 bg-primary border-primary`}
            >
              {t("shop")}
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default CartOnHeader;
