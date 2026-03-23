"use client";

import { useLocale, useTranslations } from "next-intl";
import Heading from "../Common/Heading";
import { useAuthContext } from "@/context/AuthContext";
import { useParams } from "next/navigation";
import Loading from "../Common/Loading";
import { Link, useRouter } from "@/i18n/routing";
import { useMenu } from "@/context/MenuContext";
import CartRow from "../Cart/CartRow";
import CheckOut from "../Cart/CheckOut";
import { svgEmptyCartBig } from "../svgPaths";
import LoadingCard from "../Common/LoadingCard";

const Cart = () => {
  const { profile } = useParams();
  const parsedProfile = profile as string;
  const t = useTranslations("profile");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { user, authedUser, isUserLoading } = useAuthContext();
  const { cartItems, isCartItemsLoading } = useMenu();
  const router = useRouter();

  if (
    !isUserLoading &&
    parsedProfile.toLocaleLowerCase() !==
      authedUser?.username.toLocaleLowerCase()
  ) {
    router.push(`/${authedUser?.username}/cart`);
  }

  if (isUserLoading) {
    return (
      <div className={`vFlex justify-start gap-10 h-full w-[95%] md:w-3/4`}>
        <Heading title={t("cart")} />
        <Loading style="" />
      </div>
    );
  }

  if (isCartItemsLoading && isUserLoading) {
    return (
      <div className={`vFlex justify-start gap-10 h-96 w-full md:w-3/4`}>
        <Heading title={t("cart")} />

        <div className={`vFlex justify-start gap-2 px-3 h-full`}>
          <LoadingCard style="h-28 w-full" />
          <LoadingCard style="h-28 w-full" />
          <LoadingCard style="h-28 w-full" />
        </div>
      </div>
    );
  }

  if (cartItems.length === 0 && !isCartItemsLoading) {
    return (
      <div className={`vFlex justify-start gap-10 h-96 w-full md:w-3/4`}>
        <Heading title={t("cart")} />

        <div className={`vFlex w-fit`}>
          <span className="scale-75 md:scale-100!">{svgEmptyCartBig}</span>

          <p className={`text-3xl text-gray-400 font-extralight`}>
            {t("cartEmpty")}
          </p>
        </div>

        <Link
          href={`/#categories`}
          className={`btn bg-primary border-primary hover:bg-primary/80`}
        >
          {t("shop")}
        </Link>
      </div>
    );
  }

  if (!isUserLoading && !user) {
    router.push("/sign-in");
  }

  if (!authedUser) {
    router.push("/sign-in");
    return;
  }

  return (
    <div className={`vFlex justify-start gap-10 h-screen w-full md:w-3/4`}>
      <Heading title={t("cart")} />

      <div className={`vFlex justify-start gap-2 px-3 h-full`}>
        {cartItems.map((cartItem) => (
          <CartRow key={cartItem.id} cartItem={cartItem} />
        ))}
      </div>

      <div className={`hFlex justify-between sticky bottom-0 bg-gray-50 p-4`}>
        <p className={`text-primary font-bold`}>
          {t("totalPrice")}:{" "}
          <span className={`text-third`}>
            {Number(
              cartItems
                .reduce(
                  (total, item) =>
                    total + Number(item.price) * Number(item.quantity),
                  0,
                )
                .toFixed(3),
            )}
          </span>
          <span className={`text-[10px] text-gray-400 font-bold`}>
            {isArabic ? "د.ك" : "K.D"}
          </span>
        </p>

        <CheckOut />
      </div>
    </div>
  );
};

export default Cart;
