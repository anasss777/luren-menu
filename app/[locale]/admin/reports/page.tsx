"use client";

import Heading from "@/components/Common/Heading";
import LoadingCard from "@/components/Common/LoadingCard";
import DiscountedPrice from "@/components/DiscountedPrice";
import ReportDate from "@/components/Reports/ReportDate";
import { svgLoading } from "@/components/svgPaths";
import { useMenu } from "@/context/MenuContext";
import { Link } from "@/i18n/routing";
import {
  capitalizeFirstLetter,
  groupOrdersByDate,
  prettyDateAndTimeAmPm,
} from "@/utils/common";
import { DateValue } from "@heroui/react";
import { getLocalTimeZone, today } from "@internationalized/date";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { useInView } from "react-intersection-observer";

const ReportsPage = () => {
  const t = useTranslations("admin");
  const p = useTranslations("profile");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { allOrders, isAllOrdersLoading, refreshAllOrders } = useMenu();
  const [startDate, setStartDate] = useState<DateValue | null>(
    today(getLocalTimeZone()).subtract({ months: 1 }),
  );
  const [endDate, setEndDate] = useState<DateValue | null>(
    today(getLocalTimeZone()),
  );

  const groupedOrders = useMemo(() => {
    if (!allOrders || !startDate || !endDate) return [];

    // Convert DateValue to JS Date
    const start = startDate.toDate(getLocalTimeZone());
    const end = endDate.toDate(getLocalTimeZone());

    // Optional: include the full end day
    end.setHours(23, 59, 59, 999);

    const filteredOrders = allOrders.filter((order) => {
      const orderDate = new Date(order.created_at);

      return orderDate >= start && orderDate <= end;
    });

    return groupOrdersByDate(filteredOrders);
  }, [allOrders, startDate, endDate]);

  // Infinite Scroll Logic
  const [visibleCount, setVisibleCount] = useState(10); // Initial number of products
  const { ref, inView } = useInView({
    triggerOnce: false, // Trigger multiple times
    rootMargin: "100px", // Load earlier before reaching the bottom
  });

  useEffect(() => {
    if (inView && visibleCount < groupedOrders.length) {
      setVisibleCount((prev) => prev + 10); // Load 10 more products each time
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, groupedOrders.length]);

  useEffect(() => {
    if (groupedOrders.length > 10) {
      setVisibleCount(10);
    } else {
      setVisibleCount(groupedOrders.length);
    }
  }, [, groupedOrders.length]);

  const orderStatus = (status: string) => {
    if (status === "received") {
      return p("delivered");
    } else if (status === "shipped") {
      return p("shipped");
    } else if (status === "accepted") {
      return p("approved");
    } else if (status === "pending") {
      return p("created");
    } else if (status === "canceled") {
      return p("canceled");
    }
  };

  const paymentStatus = (paymentStatus: string) => {
    return paymentStatus === "pending"
      ? p("pending")
      : paymentStatus === "paid"
        ? p("paid")
        : paymentStatus === "failed"
          ? p("failed")
          : paymentStatus === "expired"
            ? p("expired")
            : paymentStatus === "payment_cancelled"
              ? p("paymentCancelled")
              : paymentStatus === "declined_by_deema"
                ? p("declinedByDeema")
                : paymentStatus === "partially_captured"
                  ? p("partiallyCaptured")
                  : paymentStatus === "authorized"
                    ? p("authorized")
                    : paymentStatus === "fully_refunded"
                      ? p("fullyRefunded")
                      : paymentStatus === "partially_refunded"
                        ? p("partiallyRefunded")
                        : paymentStatus === "unknown"
                          ? p("unknown")
                          : "-";
  };

  if (isAllOrdersLoading) {
    return (
      <div
        className={`vFlex justify-start gap-5 h-screen px-0 md:px-5 py-5 overflow-y-auto`}
      >
        <Heading title={t("reports")} />

        <div className={`hFlex gap-2`}>
          <ReportDate initialDate={startDate} onDateChange={setStartDate} />
          <ReportDate initialDate={endDate} onDateChange={setEndDate} />

          <button
            disabled={isAllOrdersLoading}
            className={`btn bg-primary ${isAllOrdersLoading && "cursor-not-allowed"}`}
            onClick={() => refreshAllOrders()}
          >
            {t("createReport")}
          </button>

          {/* <p>startDate: {startDate?.toString()}</p>
        <p>endDate: {endDate?.toString()}</p> */}
        </div>

        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className={`vFlex`}>
            <LoadingCard style={`h-20 w-full`} />
          </div>
        ))}
      </div>
    );
  }

  if (
    !allOrders ||
    !groupedOrders ||
    allOrders.length === 0 ||
    groupedOrders.length === 0
  ) {
    return <div>No orders on the given date</div>;
  }

  return (
    <div
      className={`vFlex justify-start gap-5 h-screen px-0 md:px-5 py-5 overflow-y-auto`}
    >
      <Heading title={t("reports")} />

      <div className={`hFlex gap-2`}>
        <ReportDate initialDate={startDate} onDateChange={setStartDate} />
        <ReportDate initialDate={endDate} onDateChange={setEndDate} />

        <button className={`btn bg-primary`} onClick={() => refreshAllOrders()}>
          {t("createReport")}
        </button>

        {/* <p>startDate: {startDate?.toString()}</p>
        <p>endDate: {endDate?.toString()}</p> */}
      </div>

      {groupedOrders.slice(0, visibleCount).map((groupedOrder, index) => {
        const orderFirstItem = groupedOrder.orderItem[0];

        return (
          <div
            key={index}
            className={`vFlex lg:hFlex gap-2 px-2 lg:px-0 items-start!`}
          >
            <div
              className={`vFlex items-start gap-2 h-fit border rounded-xl p-2`}
            >
              <div className={`hFlex justify-between text-gray-400`}>
                <p className={`vFlex w-fit items-start ltr`}>
                  <span className={`text-xs`}>
                    {prettyDateAndTimeAmPm(groupedOrder.date).split(" ")[0]}
                  </span>
                  <span className={`text-[8px]`}>
                    {prettyDateAndTimeAmPm(groupedOrder.date).split(" ")[1]}
                  </span>
                </p>
                <Link
                  href={`/orders/${orderFirstItem.order_number}`}
                  target="_blank"
                  className={`hover:text-third hover:opacity-70 hover:underline transition-all duration-300 ease-linear`}
                >
                  {orderFirstItem.order_number}
                </Link>
                <p>{orderFirstItem.customer_username}</p>
                <DiscountedPrice
                  discount={orderFirstItem.order_discount}
                  price={orderFirstItem.order_price}
                />
                <p>
                  {orderFirstItem.address.includes("Table #") &&
                    orderFirstItem.address}
                </p>
              </div>

              <div className={`w-full overflow-auto rounded-md`}>
                <table className={`w-full`}>
                  <tbody className={`vFlex gap-1 rounded-md text-xs`}>
                    {groupedOrder.orderItem
                      .sort((a, b) => a.created_at.localeCompare(b.created_at))
                      .map((oi, idx) => (
                        <tr
                          key={idx}
                          className={`hFlex xl:justify-between! p-2 gap-2 border rounded-md last:mb-1`}
                        >
                          <td className={`text-wrap w-[40%]`}>
                            {isArabic ? oi.meal_name_ar : oi.meal_name_en}
                          </td>

                          <td className={`text-wrap w-[20%] text-center`}>
                            {isArabic
                              ? oi.meal_categories_ar
                              : oi.meal_categories_en}
                          </td>

                          <td
                            className={`text-wrap w-[8%] text-center whitespace-nowrap hFlex gap-1 justify-start`}
                          >
                            <span>{oi.quantity} * </span>
                            <DiscountedPrice
                              discount={oi.order_item_discount}
                              price={oi.order_item_price}
                            />
                          </td>

                          <td
                            className={`text-wrap w-[7%] text-center whitespace-nowrap`}
                          >
                            {capitalizeFirstLetter(oi.payment_method)}
                          </td>

                          <td
                            className={`text-wrap w-[7%] text-center whitespace-nowrap`}
                          >
                            {paymentStatus(oi.payment_status)}
                          </td>

                          <td
                            className={`text-wrap w-[7%] text-center whitespace-nowrap`}
                          >
                            {orderStatus(oi.status)}
                          </td>

                          <td
                            className={`text-wrap w-[7%] text-center whitespace-nowrap`}
                          >
                            {oi.delivery_method === "online"
                              ? t("online")
                              : t("restaurant")}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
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

export default ReportsPage;
