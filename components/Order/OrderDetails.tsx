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
import { groupByOrderNumber, prettyDate } from "@/utils/common";
import { useMemo } from "react";
import { useAuthContext } from "@/context/AuthContext";
import { useRouter } from "@/i18n/routing";
import { FullOrder } from "@/types/orders";

const OrderDetails = () => {
  const { order_number } = useParams();
  const t = useTranslations("ordersPage");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { userOrders, isUserOrdersLoading } = useMenu();
  const { authedUser, user, isUserLoading } = useAuthContext();
  const router = useRouter();

  const currentOrder = userOrders?.find(
    (order) => order.order_number === order_number,
  );

  const currentOrderItems = userOrders?.filter(
    (order) => order.order_number === order_number,
  );

  const groupedOrders = useMemo(() => {
    if (!userOrders) return [];

    const filteredOrders =
      currentOrder?.status === null
        ? userOrders
        : userOrders.filter((order) => order?.status === currentOrder?.status);

    return groupByOrderNumber(filteredOrders);
  }, [currentOrder?.status, userOrders]);

  const orderStatus = (orderFirstItem: FullOrder) => {
    if (orderFirstItem.status === "received") {
      return { status: t("delivered"), time: orderFirstItem.received_at };
    } else if (orderFirstItem.status === "shipped") {
      return { status: t("shipped"), time: orderFirstItem.shipped_at };
    } else if (orderFirstItem.status === "accepted") {
      return { status: t("approved"), time: orderFirstItem.accepted_at };
    } else if (orderFirstItem.status === "pending") {
      return { status: t("created"), time: orderFirstItem.created_at };
    } else if (orderFirstItem.status === "canceled") {
      return { status: t("canceled"), time: orderFirstItem.canceled_at };
    }
  };

  if (isUserOrdersLoading && isUserLoading) {
    return (
      <div className="flex flex-col justify-start items-center gap-5 h-screen w-full md:w-3/4">
        <Heading title={t("orderDetails")} />

        <span className="py-32">{svgLoading}</span>
      </div>
    );
  }

  if (!userOrders || !currentOrder) {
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
          className={`rounded-full p-1 ${currentOrder?.status === "canceled" && "bg-red-800/30! shadow-none"} ${
            currentOrder?.created_at
              ? "bg-green-400 shadow-Card2 shadow-green-300/70"
              : "bg-gray-200"
          }`}
        >
          {svgOrder(30, 30, white)}
        </span>

        <span
          className={`h-1! w-1/6 sm:w-20 ${currentOrder?.status === "canceled" && "bg-red-800/30! shadow-none"} ${
            currentOrder?.accepted_at && currentOrder?.created_at
              ? "bg-green-400 shadow-Card2 shadow-green-300/70"
              : currentOrder?.created_at && currentOrder?.status !== "canceled"
                ? `from-green-400 to-gray-200 shadow-Card2 shadow-green-300/70 ${isArabic ? `bg-linear-to-l` : `bg-linear-to-r`}`
                : "bg-gray-200"
          } `}
        ></span>

        <span
          className={`rounded-full p-1 ${currentOrder?.status === "canceled" && "bg-red-800/30! shadow-none"} ${
            currentOrder?.accepted_at
              ? "bg-green-400 shadow-Card2 shadow-green-300/70"
              : "bg-gray-200"
          }`}
        >
          {svgChefHat(30, 30, white)}
        </span>

        <span
          className={`h-1! w-1/6 sm:w-20 ${currentOrder?.status === "canceled" && "bg-red-800/30! shadow-none"} ${
            currentOrder?.shipped_at && currentOrder?.accepted_at
              ? "bg-green-400 shadow-Card2 shadow-green-300/70"
              : currentOrder?.accepted_at && currentOrder?.status !== "canceled"
                ? `from-green-400 to-gray-200 shadow-Card2 shadow-green-300/70 ${isArabic ? `bg-linear-to-l` : `bg-linear-to-r`}`
                : "bg-gray-200"
          } `}
        ></span>

        <span
          className={`rounded-full p-1 ${currentOrder?.status === "canceled" && "bg-red-800/30! shadow-none"} ${
            currentOrder?.shipped_at
              ? "bg-green-400 shadow-Card2 shadow-green-300/70"
              : "bg-gray-200"
          }`}
        >
          {svgDelivery(30, 30, white)}
        </span>

        <span
          className={`h-1! w-1/6 sm:w-20 ${currentOrder?.status === "canceled" && "bg-red-800/30! shadow-none"} ${
            currentOrder?.received_at && currentOrder?.shipped_at
              ? "bg-green-400 shadow-Card2 shadow-green-300/70"
              : currentOrder?.shipped_at && currentOrder?.status !== "canceled"
                ? `from-green-400 to-gray-200 shadow-Card2 shadow-green-300/70 ${isArabic ? `bg-linear-to-l` : `bg-linear-to-r`}`
                : "bg-gray-200"
          }`}
        ></span>

        <span
          className={`rounded-full p-1 ${currentOrder?.status === "canceled" && "bg-red-800/30! shadow-none"} ${
            currentOrder?.received_at
              ? "bg-green-400 shadow-Card2 shadow-green-300/70"
              : "bg-gray-200"
          }`}
        >
          {svgDelivered(30, 30, white)}
        </span>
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
            <span className={`text-gray-400`}>
              {currentOrder?.order_number}
            </span>
          </p>

          <p>
            <span className={`text-primary font-bold`}>{t("address")}: </span>
            <span className={`text-gray-400`}>{currentOrder?.address}</span>
          </p>

          <div className={`hFlex gap-1 justify-start w-fit`}>
            <span className={`text-primary font-bold`}>
              {t("paymentMethod")}:{" "}
            </span>
            <span className={`text-gray-400`}>
              {currentOrder?.payment_method === "cash"
                ? t("cashOnDelivery")
                : currentOrder?.payment_method === "KNET"
                  ? t("knet")
                  : t("vORm")}
            </span>
            <PaymentStatus groupedOrder={groupedOrders[0]} />
          </div>

          <p className={`hFlex gap-1 justify-start items-baseline w-fit`}>
            <span className={`text-primary font-bold`}>{t("status")}: </span>
            <span
              className={`font-bold ${
                currentOrder?.status === "received"
                  ? "text-green-400"
                  : currentOrder?.status === "accepted"
                    ? "text-blue-400"
                    : currentOrder?.status === "shipped"
                      ? "text-yellow-400"
                      : currentOrder?.status === "canceled"
                        ? "text-red-700"
                        : "text-gray-400"
              }`}
            >
              {orderStatus(currentOrder)?.status}
            </span>
            <span className={`text-xs text-third font-bold`}>
              {prettyDate(orderStatus(currentOrder)?.time || "")}
            </span>
          </p>
        </div>

        {/* Order Summary */}
        <div
          className={`vFlex justify-between items-start bg-white dark:bg-white/5 w-full sm:w-[80%] lg:w-[70%] xl:w-[60%]
          rounded-xl border border-gray-200 dark:border-gray-500/50 text-start overflow-clip`}
        >
          <p
            className={`text-primary/80 bg-third/20 w-full text-xl font-bold ps-3 py-1 rounded-t-xl`}
          >
            {t("orderSummary")}
          </p>

          <div className={`vFlex justify-start h-90 overflow-y-scroll`}>
            {currentOrderItems?.map((order, index) => (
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
                      unoptimized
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
                        className={`text-[10px] whitespace-nowrap text-gray-400 ltr`}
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
            className={`hFlex justify-end items-baseline gap-px sticky bottom-0 bg-third/10 p-4`}
          >
            <span className={`text-primary`}>{t("totalPrice")} </span>
            <span className={`text-third font-bold`}>
              {currentOrder?.order_price}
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
