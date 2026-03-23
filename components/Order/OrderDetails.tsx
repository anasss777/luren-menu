"use client";

import { useMenu } from "@/context/MenuContext";
import { useLocale, useTranslations } from "next-intl";
import Heading from "../Common/Heading";
import Image from "next/image";
import { useParams } from "next/navigation";
import {
  svgChefHat,
  svgDelivered,
  svgDelivery,
  svgLoading,
  svgOrder,
  white,
} from "../svgPaths";
import PaymentStatus from "./PaymentStatus";
import { groupByOrderNumber } from "@/utils/common";
import { useMemo } from "react";
import { useAuthContext } from "@/context/AuthContext";
import { useRouter } from "@/i18n/routing";

const OrderDetails = () => {
  const { order_number } = useParams();
  const t = useTranslations("ordersPage");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { orders, isOrdersLoading } = useMenu();
  const { authedUser, user, isUserLoading } = useAuthContext();
  const router = useRouter();

  const groupedOrders = useMemo(() => {
    if (!orders) return [];

    const filteredOrders =
      orders[0]?.status === null
        ? orders
        : orders.filter((order) => order?.status === orders[0]?.status);

    return groupByOrderNumber(filteredOrders);
  }, [orders]);

  const orderStatus = () => {
    if (orders[0]?.received_at) {
      return t("delivered");
    } else if (orders[0]?.shipped_at) {
      return t("shipped");
    } else if (orders[0]?.accepted_at) {
      return t("approved");
    } else if (orders[0]?.created_at) {
      return t("created");
    } else if (orders[0]?.canceled_at) {
      return t("canceled");
    }
  };

  if (isOrdersLoading && isUserLoading) {
    return (
      <div className="flex flex-col justify-start items-center gap-5 h-screen w-full md:w-3/4">
        <Heading title={t("orderDetails")} />

        <span className="py-32">{svgLoading}</span>
      </div>
    );
  }

  if (!orders) {
    return (
      <div
        className={`vFlex justify-start gap-40 pb-10 h-screen w-full md:w-3/4`}
      >
        <Heading title={t("orderDetails")} />

        <div className={`vFlex`}>
          <p className={`text-gray-400 text-xl font-light`}>
            {t("orderNotFound")}
          </p>
          <span className={`text-primary font-bold`}>{order_number}</span>
        </div>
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
    <div className={`vFlex justify-start gap-5 pb-2 h-fit w-full md:w-3/4`}>
      <Heading title={t("orderDetails")} />

      <div className={`hFlex`}>
        <span
          className={`rounded-full p-1 ${
            orders[0]?.created_at
              ? "bg-green-400 shadow-Card2 shadow-green-300/70"
              : "bg-gray-200"
          }`}
        >
          {svgOrder(30, 30, white)}
        </span>

        <span
          className={`h-1! w-1/6 sm:w-20 ${
            orders[0]?.accepted_at && orders[0]?.created_at
              ? "bg-green-400 shadow-Card2 shadow-green-300/70"
              : orders[0]?.created_at
                ? `from-green-400 to-gray-200 shadow-Card2 shadow-green-300/70 ${isArabic ? `bg-linear-to-l` : `bg-linear-to-r`}`
                : "bg-gray-200"
          } `}
        ></span>

        <span
          className={`rounded-full p-1 ${
            orders[0]?.accepted_at
              ? "bg-green-400 shadow-Card2 shadow-green-300/70"
              : "bg-gray-200"
          }`}
        >
          {svgChefHat(30, 30, white)}
        </span>

        <span
          className={`h-1! w-1/6 sm:w-20 ${
            orders[0]?.shipped_at && orders[0]?.accepted_at
              ? "bg-green-400 shadow-Card2 shadow-green-300/70"
              : orders[0]?.accepted_at
                ? `from-green-400 to-gray-200 shadow-Card2 shadow-green-300/70 ${isArabic ? `bg-linear-to-l` : `bg-linear-to-r`}`
                : "bg-gray-200"
          } `}
        ></span>

        <span
          className={`rounded-full p-1 ${
            orders[0]?.shipped_at
              ? "bg-green-400 shadow-Card2 shadow-green-300/70"
              : "bg-gray-200"
          }`}
        >
          {svgDelivery(30, 30, white)}
        </span>

        <span
          className={`h-1! w-1/6 sm:w-20 ${
            orders[0]?.received_at && orders[0]?.shipped_at
              ? "bg-green-400 shadow-Card2 shadow-green-300/70"
              : orders[0]?.shipped_at
                ? `from-green-400 to-gray-200 shadow-Card2 shadow-green-300/70 ${isArabic ? `bg-linear-to-l` : `bg-linear-to-r`}`
                : "bg-gray-200"
          }`}
        ></span>

        <span
          className={`rounded-full p-1 ${
            orders[0]?.received_at
              ? "bg-green-400 shadow-Card2 shadow-green-300/70"
              : "bg-gray-200"
          }`}
        >
          {svgDelivered(30, 30, white)}
        </span>

        {/* <span onClick={refreshUserOrders}>Refresh</span> */}
      </div>

      <div
        className={`vFlex lg:hFlex lg:flex-row-reverse gap-2 px-2 lg:px-0 items-start!`}
      >
        <div
          className={`vFlex items-start gap-2 h-fit lg:w-1/3 border rounded-xl p-2`}
        >
          <p>
            <span className={`text-primary font-bold`}>
              {t("orderNumber")}:{" "}
            </span>
            <span className={`text-gray-400`}>{orders[0]?.order_number}</span>
          </p>

          <p>
            <span className={`text-primary font-bold`}>{t("address")}: </span>
            <span className={`text-gray-400`}>{orders[0]?.address}</span>
          </p>

          <div className={`hFlex gap-1 justify-start w-fit`}>
            <span className={`text-primary font-bold`}>
              {t("paymentMethod")}:{" "}
            </span>
            <span className={`text-gray-400`}>
              {orders[0]?.payment_method === "cash"
                ? t("cashOnDelivery")
                : orders[0]?.payment_method === "KNET"
                  ? t("knet")
                  : t("vORm")}
            </span>
            <PaymentStatus groupedOrder={groupedOrders[0]} />
          </div>

          <p className={`hFlex gap-1 justify-start w-fit`}>
            <span className={`text-primary font-bold`}>{t("status")}: </span>
            <span
              className={`${orders[0]?.received_at ? "text-green-400" : orders[0]?.canceled_at ? "text-red-700" : "text-gray-400"}`}
            >
              {orderStatus()}
            </span>
          </p>
        </div>

        {/* Order Summary */}
        <div
          className={`vFlex justify-between items-start bg-white dark:bg-white/5 w-full sm:w-[80%] lg:w-[70%] xl:w-[60%]
          rounded-xl border border-gray-200 dark:border-gray-500/50 text-start`}
        >
          <p
            className={`text-primary/80 bg-third/20 w-full text-xl font-bold ps-3 py-1 rounded-t-xl`}
          >
            {t("orderSummary")}
          </p>

          <div className={`vFlex justify-start h-90 overflow-y-scroll`}>
            {orders.map((order, index) => (
              <div
                key={index}
                className={`hFlex justify-between gap-2 text-xs md:text-base border-b border-gray-200
                dark:border-gray-500/50 last:border-none px-2 py-3`}
              >
                {/* Photo and name */}
                <div
                  className={`hFlex sm:justify-between md:justify-center xl:justify-between gap-2`}
                >
                  <div className={`w-30`}>
                    <Image
                      src={
                        order?.photo && order?.photo.startsWith("http")
                          ? order?.photo
                          : "/images/demo"
                      }
                      alt={order?.meal_name_en}
                      height={500}
                      width={500}
                      className={`object-cover h-auto w-30 rounded-lg`}
                    />
                  </div>

                  <div className={`vFlex justify-start items-start`}>
                    {/* Product Category */}
                    <div className={`hFlex w-fit gap-1 text-gray-400 text-xs`}>
                      {isArabic
                        ? order?.meal_categories_ar
                        : order?.meal_categories_en}
                    </div>

                    <p
                      className={`hFlex justify-start gap-1 font-bold text-primary`}
                    >
                      <span className={`text-sm sm:text-xl text-start`}>
                        {isArabic ? order?.meal_name_ar : order?.meal_name_en}
                      </span>
                    </p>

                    <div className={`hFlex items-baseline gap-1 w-fit!`}>
                      <p
                        className={`text-[10px] whitespace-nowrap text-gray-400`}
                      >
                        {order?.quantity} x {order?.meal_price}
                      </p>

                      {/* price */}
                      <p className={`font-bold`}>
                        <span className={`text-third pe-px`}>
                          {Number(
                            (
                              Number(order?.meal_price) *
                              Number(order?.quantity)
                            ).toFixed(3),
                          )}
                        </span>
                        <span className={`text-[10px] text-gray-400`}>
                          {isArabic ? "د.ك" : "K.D"}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p
            className={`hFlex justify-end items-baseline gap-px sticky bottom-0 bg-white p-4`}
          >
            <span className={`text-primary`}>{t("totalPrice")} </span>
            <span className={`text-third font-bold`}>
              {orders[0]?.order_price}
            </span>
            <span className={`text-[10px] text-gray-400 font-bold`}>
              {isArabic ? "د.ك" : "K.D"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
