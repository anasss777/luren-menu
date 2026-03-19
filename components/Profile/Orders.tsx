"use client";

import {
  svgExternalLinkGray,
  svgLoading,
  svgNoImage,
  svgNoOrders,
} from "@/components/svgPaths";
import { Link } from "@/i18n/routing";
import { groupByOrderNumber, prettyDate, slugify } from "@/utils/common";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useInView } from "react-intersection-observer";
import { useMenu } from "@/context/MenuContext";
import PaymentStatus from "../Order/PaymentStatus";

type DeliveryStatus = "pending" | "on_the_way" | "received" | "canceled";

const deliveryStatusClasses: Record<DeliveryStatus, string> = {
  pending: "border-yellow-500 bg-yellow-500/20 text-yellow-600",
  received: "border-green-500 bg-green-500/20 text-green-500",
  canceled: "border-red-500 bg-red-500/20 text-red-500",
  on_the_way: "border-blue-500! bg-blue-500/20 text-blue-500",
};

const Orders = () => {
  const t = useTranslations("profile");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { orders, isOrdersLoading } = useMenu();
  const [selectedDeliveryStatus, setSelectedDeliveryStatus] = useState<
    string | null
  >(null);
  const deliveryStatuses = ["pending", "on_the_way", "received", "canceled"];

  const groupedOrders = useMemo(() => {
    if (!orders) return [];

    const filteredOrders =
      selectedDeliveryStatus === null
        ? orders
        : orders.filter((order) => order.status === selectedDeliveryStatus);

    return groupByOrderNumber(filteredOrders);
  }, [orders, selectedDeliveryStatus]);

  // Infinite Scroll Logic
  const [visibleCount, setVisibleCount] = useState(10); // Initial number of products
  const { ref, inView } = useInView({
    triggerOnce: false, // Trigger multiple times
    rootMargin: "100px", // Load earlier before reaching the bottom
  });

  useEffect(() => {
    if (inView && visibleCount < groupedOrders.length) {
      setVisibleCount((prev) => prev + 5); // Load 5 more products each time
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, groupedOrders.length]);

  useEffect(() => {
    if (groupedOrders.length > 5) {
      setVisibleCount(5);
    } else {
      setVisibleCount(groupedOrders.length);
    }
  }, [selectedDeliveryStatus, groupedOrders.length]);

  if (isOrdersLoading) {
    return (
      <div className="flex flex-col justify-center items-center gap-5 h-96 w-full">
        <span>{svgLoading}</span>
      </div>
    );
  }

  if (
    !orders ||
    !groupedOrders ||
    orders.length === 0 ||
    groupedOrders.length === 0
  ) {
    return (
      <div className="vFlex justify-start gap-4 h-96 w-full">
        <div className={`vFlex`}>
          {/* Filteration by delivery status buttons */}
          <div
            className={`hFlex justify-start sm:justify-center gap-2 h-full px-2 py-3 whitespace-nowrap overflow-x-auto overflow-y-visible
              no-scrollbar`}
          >
            <p className={`text-gray-400 text-lg font-light`}>
              {t("deliveryStatus")}:
            </p>

            <div
              className={`hFlex gap-2 w-fit py-1 px-2 rounded-lg bg-gray-200/50 dark:bg-white/5 border border-gray-200 shadow-sm
              dark:border-gray-500/20 dark:shadow-Card2Dark`}
            >
              <button
                onClick={() => setSelectedDeliveryStatus(null)}
                className={`h-fit w-fit px-3 py-0.5 rounded-md text-sm transition-all duration-300 ease-linear cursor-pointer ${
                  selectedDeliveryStatus === null
                    ? "border-third text-white bg-third scale-105 dark:shadow-third/50"
                    : `text-gray-400 bg-white dark:bg-gray-500/20 border border-gray-200 dark:border-gray-500/50 hover:text-white
                    hover:border-third hover:bg-third! hover:dark:shadow-third/50`
                }`}
              >
                {t("all")}
              </button>

              {deliveryStatuses.map((status, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedDeliveryStatus(status)}
                  className={`h-fit w-fit px-3 py-0.5 rounded-md text-sm transition-all duration-300 ease-linear cursor-pointer ${
                    selectedDeliveryStatus === status
                      ? "border-third text-white bg-third scale-105 dark:shadow-third/50"
                      : `text-gray-400 bg-white dark:bg-gray-500/20 border border-gray-200 dark:border-gray-500/50
                      hover:border-third hover:text-white hover:bg-third! hover:dark:shadow-third/50`
                  }`}
                >
                  {status === "pending"
                    ? t("pending")
                    : status === "on_the_way"
                      ? t("onTheWay")
                      : status === "received"
                        ? t("received")
                        : t("canceled")}
                </button>
              ))}
            </div>
          </div>
        </div>

        <span className="scale-75 md:scale-100!">{svgNoOrders}</span>
        <p className={`text-3xl opacity-60 font-extralight`}>{t("noOrders")}</p>

        <Link
          href={`/#categories`}
          className={`btn2 bg-primary border-primary`}
        >
          {t("shop")}
        </Link>
      </div>
    );
  }

  return (
    <div className={`vFlex justify-start gap-5 pb-10 h-screen w-full md:w-3/4`}>
      <div className={`vFlex`}>
        {/* Filteration by delivery status buttons */}
        <div
          className={`hFlex justify-start sm:justify-center gap-2 h-full px-2 py-3 whitespace-nowrap overflow-x-auto overflow-y-visible
            no-scrollbar`}
        >
          <p className={`text-gray-400 text-lg font-light`}>
            {t("deliveryStatus")}:
          </p>

          <div
            className={`hFlex gap-2 w-fit py-1 px-2 rounded-lg bg-gray-100 dark:bg-white/5 border border-gray-200 shadow-sm
              dark:border-gray-500/20 dark:shadow-Card2Dark`}
          >
            <button
              onClick={() => setSelectedDeliveryStatus(null)}
              className={`h-fit w-fit px-3 py-0.5 rounded-md text-sm transition-all duration-300 ease-linear cursor-pointer ${
                selectedDeliveryStatus === null
                  ? "border-third text-white bg-third scale-105 dark:shadow-third/50"
                  : `text-gray-400 bg-white dark:bg-gray-500/20 border border-gray-200 dark:border-gray-500/50
                  hover:border-third hover:text-white hover:bg-third! hover:dark:shadow-third/50`
              }`}
            >
              {t("all")}
            </button>

            {deliveryStatuses.map((status, index) => (
              <button
                key={index}
                onClick={() => setSelectedDeliveryStatus(status)}
                className={`h-fit w-fit px-3 py-0.5 rounded-md text-sm transition-all duration-300 ease-linear cursor-pointer ${
                  selectedDeliveryStatus === status
                    ? "border-third text-white bg-third scale-105 dark:shadow-third/50"
                    : `text-gray-400 bg-white dark:bg-gray-500/20 border border-gray-200 dark:border-gray-500/50
                    hover:border-third hover:text-white hover:bg-third! hover:dark:shadow-third/50`
                }`}
              >
                {status === "pending"
                  ? t("pending")
                  : status === "on_the_way"
                    ? t("onTheWay")
                    : status === "received"
                      ? t("received")
                      : t("canceled")}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs text-gray-400 font-light">
          {t("showing")}{" "}
          {visibleCount > groupedOrders.length
            ? groupedOrders.length
            : visibleCount}{" "}
          {t("of")} {groupedOrders.length} {t("orders")}
        </p>
      </div>

      {groupedOrders.slice(0, visibleCount).map((groupedOrder, index) => {
        const orderFirstItem = groupedOrder.orderItem[0];

        const deliveryStatus = orderFirstItem.status as DeliveryStatus;

        return (
          <div key={index} className={`vFlex px-2 last:pb-4`}>
            <div
              className={`vFlex border border-gray-200 dark:border-gray-500/30 rounded-t-xl rounded-s-xl`}
            >
              {/* Order Info header */}
              <div
                className={`vFlex gap-3 items-start! bg-gray-100 dark:bg-white/5 text-gray-400 dark:text-gray-500 px-2 sm:px-4
                py-2 pt-3 lg:pt-2 rounded-t-xl text-sm font-light`}
              >
                <div
                  className={`grid2c lg:grid3c items-start justify-start lg:justify-center gap-2`}
                >
                  <div
                    className={`hFlex flex-wrap justify-start gap-1 text-xs font-light`}
                  >
                    <p className={`dark:text-white text-primary font-medium`}>
                      {t("orderNumber")}:
                    </p>
                    <p>{orderFirstItem.order_number}</p>
                    <Link
                      href={`/orders/${orderFirstItem.order_number}`}
                      target="_blank"
                      className="p-1 rounded-md border border-gray-200 dark:border-gray-500/50 bg-white/50 hover:bg-black/5
                      dark:hover:bg-white/20 transition-all duration-300 ease-linear cursor-pointer"
                    >
                      {svgExternalLinkGray}
                    </Link>
                  </div>

                  <p className={`flex w-full gap-1 text-xs font-light`}>
                    <span
                      className={`dark:text-white text-primary font-medium`}
                    >
                      {t("date")}
                    </span>
                    {prettyDate(orderFirstItem?.created_at)}
                  </p>

                  {/* <p className={`flex w-full gap-1 text-xs font-light`}>
                    <span
                      className={`dark:text-white text-primary font-medium`}
                    >
                      {t("productsCount")}
                    </span>
                    {groupedOrder.orderItem.length}
                  </p> */}

                  <p className={`text-xs font-light col-span-3`}>
                    <span
                      className={`dark:text-white text-primary font-medium`}
                    >
                      {t("address")}
                      {": "}
                    </span>
                    {orderFirstItem.address || "-"}
                  </p>

                  {/* Payment */}
                  <div
                    className={`min-[450px]:hFlex vFlex flex-wrap items-start! min-[450px]:items-center! justify-start! gap-2 w-fit!`}
                  >
                    <p className={`text-xs font-light`}>
                      <span
                        className={`dark:text-white text-primary font-medium`}
                      >
                        {t("paymentMethod")}
                        {": "}
                      </span>
                      {orderFirstItem.payment_method === "cash"
                        ? t("cash")
                        : orderFirstItem.payment_method === "KNET"
                          ? t("knet")
                          : orderFirstItem.payment_method === "deema"
                            ? "Deema"
                            : t("visaOrMaster")}
                    </p>
                    <PaymentStatus groupedOrder={groupedOrder} />
                  </div>

                  {/* Delivery */}
                  <div
                    className={`min-[450px]:hFlex vFlex flex-wrap items-start! min-[450px]:items-center! justify-start! gap-2 w-fit!`}
                  >
                    <p className={`text-xs font-light`}>
                      <span
                        className={`dark:text-white text-primary font-medium`}
                      >
                        {t("deliveryMethod")}
                        {": "}
                      </span>
                      {orderFirstItem.delivery_method === "pickup"
                        ? t("pickup")
                        : t("delivery")}
                    </p>
                    <p
                      className={`h-fit w-fit px-2 p-1 text-xs rounded-full border ${deliveryStatusClasses[deliveryStatus]}`}
                    >
                      {deliveryStatus === "pending"
                        ? t("pending")
                        : deliveryStatus === "on_the_way"
                          ? t("onTheWay")
                          : deliveryStatus === "received"
                            ? t("received")
                            : t("canceled")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Order items list */}
              <div
                className={`vFlex gap-1 p-1 sm:px-4 rounded-b-xl rounded-e-none`}
              >
                {groupedOrder.orderItem
                  .sort((a, b) => a.created_at.localeCompare(b.created_at))
                  .map((oi, idx) => (
                    <div
                      key={idx}
                      className={`hFlex xl:justify-between! p-2 gap-2 text-xs md:text-base border rounded-md bg-white
                      border-gray-200 dark:border-gray-500/20 last:border-none`}
                    >
                      {/* Photo and name */}
                      <div
                        className={`hFlex sm:justify-between md:justify-center xl:justify-between gap-2 w-[95%] xl:w-full`}
                      >
                        <div className={`w-24!`}>
                          <Image
                            src={
                              oi.photo && oi.photo.startsWith("http")
                                ? oi.photo
                                : "/images/demo.png"
                            }
                            alt={oi.meal_name_en}
                            height={1024}
                            width={1024}
                            className={`object-cover w-24! rounded-lg`}
                          />
                        </div>

                        <div className={`vFlex justify-start items-start`}>
                          {/* Product Category */}
                          <Link
                            href={`/category/${slugify(oi.meal_categories_en)}`}
                            className={`hFlex w-fit gap-1 text-gray-400 hover:text-third transition-colors duration-300 ease-linear`}
                          >
                            {isArabic
                              ? oi.meal_categories_ar
                              : oi.meal_categories_en}
                          </Link>

                          <p
                            className={`hFlex justify-start gap-1 font-bold py-3 text-primary`}
                          >
                            <span className={`text-sm sm:text-xl text-start`}>
                              {isArabic ? oi.meal_name_ar : oi.meal_name_en}
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* price */}
                      <div
                        className={`hFlex justify-end! gap-4 text-gray-500 font-light mb-2 w-fit!`}
                      >
                        <p className={`text-primary pb-1 pt-2`}>
                          <span className={`text-third`}>
                            {Number(
                              (
                                Number(oi.meal_price) * Number(oi.quantity)
                              ).toFixed(3),
                            )}
                          </span>
                          <span className={`text-[8px] text-gray-400`}>
                            {isArabic ? "د.ك" : "K.D"}
                          </span>
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Price */}
            <div className={`hFlex justify-end`}>
              <div
                className={` bg-primary text-white px-2 rounded-b-md shadow-lg dark:shadow-lg`}
              >
                <p>
                  {orderFirstItem.order_price || "-"}
                  {isArabic ? "د.ك" : "K.D"}
                </p>
              </div>
            </div>
          </div>
        );
      })}

      {/* Infinite Scroll Trigger */}
      {visibleCount < groupedOrders.length && (
        <div ref={ref} className="flex justify-center py-10">
          <span>{svgLoading}</span>
        </div>
      )}
    </div>
  );
};

export default Orders;
