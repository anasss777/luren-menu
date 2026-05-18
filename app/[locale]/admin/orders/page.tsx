"use client";

import {
  lightGray,
  svgAdd,
  svgChefHat,
  svgDelivered,
  svgDelivery,
  svgLoading,
  svgLoadingWhiteSmall,
  svgNoOrders,
  svgOrder,
  svgPrint,
  svgReload,
  white,
} from "@/components/svgPaths";
import { Link } from "@/i18n/routing";
import {
  getCurrentDateTime,
  groupByOrderNumber,
  prettyDate,
} from "@/utils/common";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useInView } from "react-intersection-observer";
import { useMenu } from "@/context/MenuContext";
import Heading from "@/components/Common/Heading";
import PaymentStatus from "@/components/Order/PaymentStatus";
import { FullOrder, Order } from "@/types/orders";
import { updateOrder } from "@/utils/orders";

type DeliveryStatus =
  | "pending"
  | "accepted"
  | "shipped"
  | "received"
  | "canceled";

const deliveryStatusClasses: Record<DeliveryStatus, string> = {
  pending: "border-yellow-500 bg-yellow-500/20 text-yellow-600",
  accepted: "border-green-500 bg-green-500/20 text-green-500",
  received: "border-green-500 bg-green-500/20 text-green-500",
  canceled: "border-red-500 bg-red-500/20 text-red-500",
  shipped: "border-blue-500! bg-blue-500/20 text-blue-500",
};

const OrdersPage = () => {
  const t = useTranslations("profile");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { allOrders, isAllOrdersLoading, refreshAllOrders } = useMenu();
  const [selectedDeliveryStatus, setSelectedDeliveryStatus] = useState<
    string | null
  >(null);
  const [firstMount, setFirstMount] = useState(true);
  const deliveryStatuses = [
    "pending",
    "accepted",
    "shipped",
    "received",
    "canceled",
  ];
  const [updateLoading, setUpdateLoading] = useState(-1);
  const [cancelLoading, setCancelLoading] = useState(-1);

  const groupedOrders = useMemo(() => {
    if (!allOrders) return [];

    const filteredOrders =
      selectedDeliveryStatus === null
        ? allOrders
        : allOrders.filter((order) => order.status === selectedDeliveryStatus);

    return groupByOrderNumber(filteredOrders);
  }, [allOrders, selectedDeliveryStatus]);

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

  const orderStatusButton = (orderFirstItem: FullOrder) => {
    if (orderFirstItem.shipped_at) {
      return t("orderReceived");
    } else if (orderFirstItem.accepted_at) {
      return t("shipOrder");
    } else if (orderFirstItem.created_at) {
      return t("acceptOrder");
    }
  };

  const handleUpdateOrderStatus = async (
    orderFirstItem: FullOrder,
    index: number,
  ) => {
    let updateData: Partial<Order> = { id: -1 };

    if (orderFirstItem.status === "shipped") {
      updateData = {
        status: "received",
        received_at: getCurrentDateTime(),
      };
    } else if (orderFirstItem.status === "accepted") {
      updateData = {
        status: "shipped",
        shipped_at: getCurrentDateTime(),
      };
    } else if (orderFirstItem.status === "pending") {
      updateData = {
        status: "accepted",
        accepted_at: getCurrentDateTime(),
      };
    }

    if (updateData.id === -1) return;

    setUpdateLoading(index);

    await updateOrder({
      id: orderFirstItem.id,
      ...updateData,
    });

    await refreshAllOrders();
    setUpdateLoading(-1);
  };

  const handleCancelOrder = async (
    orderFirstItem: FullOrder,
    index: number,
  ) => {
    setCancelLoading(index);

    await updateOrder({
      id: orderFirstItem.id,
      status: "canceled",
      canceled_at: getCurrentDateTime(),
    });

    await refreshAllOrders();
    setCancelLoading(-1);
  };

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

  useEffect(() => {
    setTimeout(() => {
      setFirstMount(false);
    }, 10000);
  }, []);

  if (isAllOrdersLoading && firstMount) {
    return (
      <div
        className={`vFlex justify-start gap-5 py-5 h-screen w-full md:w-3/4`}
      >
        <Heading title={t("orders")} />

        <div className={`vFlex`}>
          {/* Filteration by delivery status buttons */}
          <div
            className={`vFlex items-start sm:items-center gap-2 h-full px-2 py-3 whitespace-nowrap overflow-x-auto overflow-y-visible
              no-scrollbar`}
          >
            <p className={`text-gray-400 text-xs font-light`}>
              {t("deliveryStatus")}:
            </p>

            <div
              className={`hFlex gap-2 w-fit py-1 px-2 rounded-lg bg-gray-200/50 dark:bg-white/5 border border-gray-200 shadow-sm
              dark:border-gray-500/20 dark:shadow-Card2Dark`}
            >
              <button
                onClick={() => setSelectedDeliveryStatus(null)}
                className={`h-fit w-fit px-3 py-0.5 rounded-md text-xs transition-all duration-300 ease-linear cursor-pointer ${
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
                  className={`h-fit w-fit px-3 py-0.5 rounded-md text-xs transition-all duration-300 ease-linear cursor-pointer ${
                    selectedDeliveryStatus === status
                      ? "border-third text-white bg-third scale-105 dark:shadow-third/50"
                      : `text-gray-400 bg-white dark:bg-gray-500/20 border border-gray-200 dark:border-gray-500/50
                      hover:border-third hover:text-white hover:bg-third! hover:dark:shadow-third/50`
                  }`}
                >
                  {status === "pending"
                    ? t("pending")
                    : status === "accepted"
                      ? t("accepted")
                      : status === "shipped"
                        ? t("onTheWay")
                        : status === "received"
                          ? t("received")
                          : t("canceled")}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center gap-5 h-96 w-full">
          <span>{svgLoading}</span>
        </div>

        <div
          className={`absolute bottom-7 md:top-7 flex h-fit ${isArabic ? "left-7" : "right-7"}`}
        >
          <Link
            href={`/admin/orders/add`}
            className={`hFlex w-fit gap-2 btn bg-primary py-2`}
          >
            <span>{svgAdd}</span>
            <span>{t("addOrder")}</span>
          </Link>
        </div>
      </div>
    );
  }

  if (
    !allOrders ||
    !groupedOrders ||
    allOrders.length === 0 ||
    groupedOrders.length === 0
  ) {
    return (
      <div
        className={`vFlex justify-start gap-5 py-5 h-screen w-full md:w-3/4`}
      >
        <Heading title={t("orders")} />

        <div className={`vFlex`}>
          {/* Filteration by delivery status buttons */}
          <div
            className={`vFlex items-start sm:items-center gap-2 h-full px-2 py-3 whitespace-nowrap overflow-x-auto overflow-y-visible
              no-scrollbar`}
          >
            <p className={`text-gray-400 text-xs font-light`}>
              {t("deliveryStatus")}:
            </p>

            <div
              className={`hFlex gap-2 w-fit py-1 px-2 rounded-lg bg-gray-200/50 dark:bg-white/5 border border-gray-200 shadow-sm
              dark:border-gray-500/20 dark:shadow-Card2Dark`}
            >
              <button
                onClick={() => setSelectedDeliveryStatus(null)}
                className={`h-fit w-fit px-3 py-0.5 rounded-md text-xs transition-all duration-300 ease-linear cursor-pointer ${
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
                  className={`h-fit w-fit px-3 py-0.5 rounded-md text-xs transition-all duration-300 ease-linear cursor-pointer ${
                    selectedDeliveryStatus === status
                      ? "border-third text-white bg-third scale-105 dark:shadow-third/50"
                      : `text-gray-400 bg-white dark:bg-gray-500/20 border border-gray-200 dark:border-gray-500/50
                      hover:border-third hover:text-white hover:bg-third! hover:dark:shadow-third/50`
                  }`}
                >
                  {status === "pending"
                    ? t("pending")
                    : status === "accepted"
                      ? t("accepted")
                      : status === "shipped"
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

        <div
          className={`absolute bottom-7 md:top-7 flex h-fit ${isArabic ? "left-7" : "right-7"}`}
        >
          <Link
            href={`/admin/orders/add`}
            className={`hFlex w-fit gap-2 btn bg-primary py-2`}
          >
            <span>{svgAdd}</span>
            <span>{t("addOrder")}</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`vFlex justify-start gap-5 h-screen px-0 md:px-5 py-5 overflow-y-auto`}
    >
      <Heading title={t("orders")} />

      <div className={`vFlex`}>
        {/* Filteration by delivery status buttons */}
        <div
          className={`vFlex items-start sm:items-center gap-2 h-full px-2 py-3 whitespace-nowrap overflow-x-auto overflow-y-visible
            no-scrollbar`}
        >
          <p className={`text-gray-400 text-xs font-light`}>
            {t("deliveryStatus")}:
          </p>

          <div
            className={`hFlex gap-2 w-fit py-1 px-2 rounded-lg bg-gray-100 dark:bg-white/5 border border-gray-200 shadow-sm
              dark:border-gray-500/20 dark:shadow-Card2Dark`}
          >
            <button
              onClick={refreshAllOrders}
              className={`p-1 rounded-full bg-gray-200 border border-gray-300 hover:bg-gray-200/50 hover:border-gray-300/70
                transition-all duration-300 ease-linear cursor-pointer ${isAllOrdersLoading && "animate-spin"}`}
            >
              {svgReload(17, 17, lightGray)}
            </button>

            <button
              onClick={() => setSelectedDeliveryStatus(null)}
              className={`h-fit w-fit px-3 py-0.5 rounded-md text-xs transition-all duration-300 ease-linear cursor-pointer ${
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
                className={`h-fit w-fit px-3 py-0.5 rounded-md text-xs transition-all duration-300 ease-linear cursor-pointer ${
                  selectedDeliveryStatus === status
                    ? "border-third text-white bg-third scale-105 dark:shadow-third/50"
                    : `text-gray-400 bg-white dark:bg-gray-500/20 border border-gray-200 dark:border-gray-500/50
                    hover:border-third hover:text-white hover:bg-third! hover:dark:shadow-third/50`
                }`}
              >
                {status === "pending"
                  ? t("pending")
                  : status === "accepted"
                    ? t("accepted")
                    : status === "shipped"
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

        return (
          <div
            key={index}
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
                  {orderFirstItem.order_number}
                </span>
              </p>

              <p>
                <span className={`text-primary font-bold`}>
                  {t("address")}:{" "}
                </span>
                <span className={`text-gray-400`}>
                  {orderFirstItem.address}
                </span>
              </p>

              <div className={`hFlex gap-1 justify-start w-fit`}>
                <span className={`text-primary font-bold`}>
                  {t("paymentMethod")}:{" "}
                </span>
                <span className={`text-gray-400`}>
                  {orderFirstItem.payment_method === "cash"
                    ? t("cashOnDelivery")
                    : orderFirstItem.payment_method === "KNET"
                      ? t("knet")
                      : t("vORm")}
                </span>
                <PaymentStatus groupedOrder={groupedOrders[0]} />
              </div>

              <p className={`hFlex gap-1 justify-start items-baseline w-fit`}>
                <span className={`text-primary font-bold`}>
                  {t("status")}:{" "}
                </span>
                <span
                  className={`font-bold ${
                    orderFirstItem.status === "received"
                      ? "text-green-400"
                      : orderFirstItem.status === "accepted"
                        ? "text-blue-400"
                        : orderFirstItem.status === "shipped"
                          ? "text-yellow-400"
                          : orderFirstItem.status === "canceled"
                            ? "text-red-700"
                            : "text-gray-400"
                  }`}
                >
                  {orderStatus(orderFirstItem)?.status}
                </span>
                <span className={`text-xs text-third font-bold`}>
                  {prettyDate(orderStatus(orderFirstItem)?.time || "")}
                </span>
              </p>

              {orderFirstItem?.status !== "canceled" && (
                <div className={`hFlex`}>
                  <span
                    className={`rounded-full p-1 ${
                      orderFirstItem?.created_at
                        ? "bg-green-400 shadow-Card2 shadow-green-300/70"
                        : "bg-gray-200"
                    }`}
                  >
                    {svgOrder(30, 30, white)}
                  </span>

                  <span
                    className={`h-1! w-1/6 ${
                      orderFirstItem?.accepted_at && orderFirstItem?.created_at
                        ? "bg-green-400 shadow-Card2 shadow-green-300/70"
                        : orderFirstItem?.created_at
                          ? `from-green-400 to-gray-200 shadow-Card2 shadow-green-300/70 ${isArabic ? `bg-linear-to-l` : `bg-linear-to-r`}`
                          : "bg-gray-200"
                    } `}
                  ></span>

                  <span
                    className={`rounded-full p-1 ${
                      orderFirstItem?.accepted_at
                        ? "bg-green-400 shadow-Card2 shadow-green-300/70"
                        : "bg-gray-200"
                    }`}
                  >
                    {svgChefHat(30, 30, white)}
                  </span>

                  <span
                    className={`h-1! w-1/6 ${
                      orderFirstItem?.shipped_at && orderFirstItem?.accepted_at
                        ? "bg-green-400 shadow-Card2 shadow-green-300/70"
                        : orderFirstItem?.accepted_at
                          ? `from-green-400 to-gray-200 shadow-Card2 shadow-green-300/70 ${isArabic ? `bg-linear-to-l` : `bg-linear-to-r`}`
                          : "bg-gray-200"
                    } `}
                  ></span>

                  <span
                    className={`rounded-full p-1 ${
                      orderFirstItem?.shipped_at
                        ? "bg-green-400 shadow-Card2 shadow-green-300/70"
                        : "bg-gray-200"
                    }`}
                  >
                    {svgDelivery(30, 30, white)}
                  </span>

                  <span
                    className={`h-1! w-1/6 ${
                      orderFirstItem?.received_at && orderFirstItem?.shipped_at
                        ? "bg-green-400 shadow-Card2 shadow-green-300/70"
                        : orderFirstItem?.shipped_at
                          ? `from-green-400 to-gray-200 shadow-Card2 shadow-green-300/70 ${isArabic ? `bg-linear-to-l` : `bg-linear-to-r`}`
                          : "bg-gray-200"
                    }`}
                  ></span>

                  <span
                    className={`rounded-full p-1 ${
                      orderFirstItem?.received_at
                        ? "bg-green-400 shadow-Card2 shadow-green-300/70"
                        : "bg-gray-200"
                    }`}
                  >
                    {svgDelivered(30, 30, white)}
                  </span>
                </div>
              )}

              <div className={`hFlex gap-2 justify-start`}>
                {orderFirstItem?.status !== "received" &&
                  orderFirstItem?.status !== "canceled" && (
                    <button
                      className={`btn bg-primary border-primary hFlex w-fit gap-1 text-sm`}
                      onClick={() =>
                        handleUpdateOrderStatus(orderFirstItem, index)
                      }
                    >
                      <span>
                        {updateLoading === index && svgLoadingWhiteSmall}
                      </span>
                      <span>{orderStatusButton(orderFirstItem)}</span>
                    </button>
                  )}

                {orderFirstItem?.status !== "received" &&
                  orderFirstItem?.status !== "canceled" && (
                    <button
                      className={`btn bg-red-700/20 border border-red-700 text-red-700  hFlex w-fit gap-1 text-sm`}
                      onClick={() => handleCancelOrder(orderFirstItem, index)}
                    >
                      <span>
                        {cancelLoading === index && svgLoadingWhiteSmall}
                      </span>
                      <span>{t("cancelOrder")}</span>
                    </button>
                  )}

                <Link
                  href={`/admin/orders/${orderFirstItem.order_number}/print`}
                  className={`btn px-2 bg-blue-400 cursor-pointer`}
                >
                  {svgPrint(20, 20, white)}
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className={`vFlex px-2 md:px-0 last:pb-4 md:w-3/4`}>
              <div
                className={`vFlex border border-gray-200 dark:border-gray-500/30 rounded-xl`}
              >
                {/* Order Info header */}
                <div
                  className={`vFlex gap-3 items-start! bg-third/20 dark:bg-white/5 text-gray-400 dark:text-gray-500 px-2 sm:px-4
                py-2 pt-3 lg:pt-2 rounded-t-xl text-sm font-light`}
                >
                  <div className={`hFlex items-start justify-between gap-2`}>
                    <div
                      className={`hFlex flex-wrap justify-start gap-1 text-xs font-light w-fit`}
                    >
                      <p className={`dark:text-white text-primary font-medium`}>
                        {t("orderNumber")}:
                      </p>
                      <p>{orderFirstItem.order_number}</p>
                    </div>

                    <Link
                      href={`/admin/users/${orderFirstItem.customer_username}`}
                      className={`text-third font-bold hover:text-third/70 transition-all duration-300 ease-linear`}
                    >
                      @{orderFirstItem.customer_username}
                    </Link>

                    <p className={`text-xs text-third font-bold`}>
                      {prettyDate(orderFirstItem.created_at)}
                    </p>

                    {/* Price */}
                    <p
                      className={`hFlex flex-wrap items-baseline gap-px text-primary text-xs w-fit`}
                    >
                      <span>{t("totalPrice")}: </span>
                      <span className={`text-third font-bold`}>
                        {orderFirstItem.order_price}
                      </span>
                      <span className={`text-[10px] text-gray-400`}>
                        {isArabic ? "د.ك" : "K.D"}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Order items list */}
                <div
                  className={`vFlex justify-start gap-1 p-1 rounded-b-xl rounded-e-none h-fit max-h-84 overflow-y-scroll`}
                >
                  {groupedOrder.orderItem
                    .sort((a, b) => a.created_at.localeCompare(b.created_at))
                    .map((oi, idx) => (
                      <div
                        key={idx}
                        className={`hFlex xl:justify-between! p-2 gap-2 text-xs md:text-base border rounded-md bg-gray-100
                        border-gray-300 dark:border-gray-500/20 last:mb-1`}
                      >
                        {/* Photo and name */}
                        <div
                          className={`hFlex sm:justify-between md:justify-center xl:justify-between gap-2 w-[95%] xl:w-full`}
                        >
                          <div className={`w-24!`}>
                            <Image
                              unoptimized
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
                            <div
                              className={`hFlex w-fit gap-1 text-gray-400 text-xs`}
                            >
                              {isArabic
                                ? oi.meal_categories_ar
                                : oi.meal_categories_en}
                            </div>

                            <p
                              className={`hFlex justify-start gap-1 font-bold text-primary`}
                            >
                              <span className={`text-sm sm:text-xl text-start`}>
                                {isArabic ? oi.meal_name_ar : oi.meal_name_en}
                              </span>
                            </p>

                            <div
                              className={`hFlex items-baseline gap-1 w-fit!`}
                            >
                              <p
                                className={`text-[10px] whitespace-nowrap text-gray-400 ltr`}
                              >
                                {oi.quantity} x {oi.meal_price}
                              </p>

                              {/* price */}
                              <p className={`font-bold`}>
                                <span className={`text-third pe-px`}>
                                  {Number(
                                    (
                                      Number(oi.meal_price) *
                                      Number(oi.quantity)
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

      <div
        className={`absolute bottom-7 md:top-7 flex h-fit ${isArabic ? "left-7" : "right-7"}`}
      >
        <Link
          href={`/admin/orders/add`}
          className={`hFlex w-fit gap-2 btn bg-primary py-2`}
        >
          <span>{svgAdd}</span>
          <span>{t("addOrder")}</span>
        </Link>
      </div>
    </div>
  );
};

export default OrdersPage;
