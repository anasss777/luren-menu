"use client";

import { useLocale } from "next-intl";

type Props = {
  price: number;
  discount: number;
};

const DiscountedPrice = ({ discount, price }: Props) => {
  const locale = useLocale();
  const isArabic = locale === "ar";

  return (
    <>
      {discount > 0 ? (
        <span className={`hFlex gap-1 w-fit items-baseline`}>
          <span className={`line-through text-gray-400`}>{price}</span>

          <span>{price - discount}</span>

          <span className={`text-[8px] text-gray-400`}>
            {isArabic ? "د.ك" : "K.D"}
          </span>
        </span>
      ) : (
        <span className={`hFlex gap-1 w-fit items-baseline`}>
          <span>{price}</span>

          <span className={`text-[8px] text-gray-400`}>
            {isArabic ? "د.ك" : "K.D"}
          </span>
        </span>
      )}
    </>
  );
};

export default DiscountedPrice;
