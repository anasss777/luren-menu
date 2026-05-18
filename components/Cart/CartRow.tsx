import { Link } from "@/i18n/routing";
import { CartItem } from "@/types/cart";
import { slugify } from "@/utils/common";
import { useLocale } from "next-intl";
import Image from "next/image";
import AddToCart from "./AddToCart";

type Props = {
  cartItem: CartItem;
};

const CartRow = ({ cartItem }: Props) => {
  const locale = useLocale();
  const isArabic = locale === "ar";

  return (
    <div
      className={`hFlex gap-2 border border-gray-200 p-2 dark:border-gray-500/20 rounded-xl bg-white dark:bg-white/5
      shadow-Card2 dark:shadow-Card2Dark`}
    >
      <div className={`flex justify-center items-center h-24! w-24!`}>
        <div className={`h-24! w-24!`}>
          <Image
            unoptimized
            src={
              cartItem.photo && cartItem.photo.startsWith("http")
                ? cartItem.photo
                : "/images/demo.png"
            }
            alt={cartItem.meal_name_en}
            height={1024}
            width={1024}
            className={`object-cover h-24! w-24! rounded-lg`}
          />
        </div>
      </div>

      <div className={`vFlex justify-start items-start`}>
        {/* Product Category */}
        <Link
          href={`/category/${slugify(cartItem.meal_categories_en)}`}
          className={`hFlex w-fit gap-1 text-gray-400 text-xs hover:text-third transition-colors duration-300 ease-linear`}
        >
          {isArabic ? cartItem.meal_categories_ar : cartItem.meal_categories_en}
        </Link>

        {/* Product name */}
        <p className={`hFlex justify-start gap-1 font-bold py-3 text-primary`}>
          <span className={`text-sm sm:text-xl text-start`}>
            {isArabic ? cartItem.meal_name_ar : cartItem.meal_name_en}
          </span>
        </p>

        {/* Produc price */}
        <div className={`hFlex items-baseline gap-1 w-fit!`}>
          <p className={`text-[10px] whitespace-nowrap text-gray-400 ltr`}>
            {cartItem?.quantity} x {cartItem?.price}
          </p>

          {/* price */}
          <p className={`font-bold`}>
            <span className={`text-third pe-px`}>
              {Number(
                (Number(cartItem?.price) * Number(cartItem?.quantity)).toFixed(
                  3,
                ),
              )}
            </span>
            <span className={`text-[10px] text-gray-400`}>
              {isArabic ? "د.ك" : "K.D"}
            </span>
          </p>
        </div>
      </div>

      <AddToCart meal_id={cartItem.meal_id} cart_id={cartItem.id} isCartPage />
    </div>
  );
};

export default CartRow;
