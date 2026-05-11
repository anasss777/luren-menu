"use client";

import FilterByCategory from "@/components/Category/FilterByCategory";
import Heading from "@/components/Common/Heading";
import LoadingCard from "@/components/Common/LoadingCard";
import TotalsRows from "@/components/Common/TotalsRows";
import DiscountedPrice from "@/components/DiscountedPrice";
import ReportDate from "@/components/Reports/ReportDate";
import {
  primary,
  svgLoading,
  svgNoOrders,
  svgPrint,
  svgSearch,
} from "@/components/svgPaths";
import { useMenu } from "@/context/MenuContext";
import { Link } from "@/i18n/routing";
import {
  capitalizeFirstLetter,
  getTotals,
  groupOrdersByDate,
  prettyDate,
  prettyDateAndTimeAmPm,
  stringToArray,
} from "@/utils/common";
import { searchOrders } from "@/utils/searchOrders";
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
  const { allOrders, isAllOrdersLoading, refreshAllOrders, categories } =
    useMenu();
  const [startDate, setStartDate] = useState<DateValue | null>(
    today(getLocalTimeZone()).subtract({ months: 1 }),
  );
  const [endDate, setEndDate] = useState<DateValue | null>(
    today(getLocalTimeZone()),
  );
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [printPageURL, setPrintPageURL] = useState("");
  const [dateQuickPick, setDateQuickPick] = useState("lastMonth");

  const currentCategories = categories.filter((c) =>
    selectedCategories.includes(c.id),
  );

  const groupedOrders = useMemo(() => {
    if (!allOrders || !startDate || !endDate) return [];

    // Convert DateValue to JS Date
    const start = startDate.toDate(getLocalTimeZone());
    const end = endDate.toDate(getLocalTimeZone());

    // Optional: include the full end day
    end.setHours(23, 59, 59, 999);

    let filteredOrders = allOrders;

    filteredOrders = allOrders.filter((order) => {
      const orderDate = new Date(order.created_at);

      return orderDate >= start && orderDate <= end;
    });

    if (selectedCategories.length > 0) {
      filteredOrders = filteredOrders.filter((order) =>
        stringToArray(order.meal_categories_ids)?.some((category) =>
          selectedCategories.includes(Number(category)),
        ),
      );
    }

    filteredOrders = searchOrders(searchTerm, filteredOrders);

    return groupOrdersByDate(filteredOrders);
  }, [allOrders, startDate, endDate, selectedCategories, searchTerm]);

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

  useEffect(() => {
    setPrintPageURL(() => {
      const start = startDate?.toString();
      const end = endDate?.toString();

      if (!start || !end) {
        return "/admin/reports";
      } else {
        return `/admin/reports/print?start=${encodeURIComponent(
          start,
        )}&end=${encodeURIComponent(end)}${searchTerm.length > 0 ? `&search_term=${encodeURIComponent(searchTerm)}` : ""}${
          selectedCategories.length > 0
            ? `&categories_ids=${encodeURIComponent(selectedCategories.join(","))}`
            : ""
        }`;
      }
    });
  }, [endDate, searchTerm, selectedCategories, startDate]);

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

  const handleCategorySelect = (categoryIds: number[]) => {
    setSelectedCategories(categoryIds);
  };

  const handleQuickDatePick = async (date: string) => {
    if (date === "today") {
      setDateQuickPick("today");
      setStartDate(today(getLocalTimeZone()));
      setEndDate(today(getLocalTimeZone()));
      await refreshAllOrders();
    } else if (date === "yesterday") {
      setDateQuickPick("yesterday");
      setStartDate(today(getLocalTimeZone()).subtract({ days: 1 }));
      setEndDate(today(getLocalTimeZone()));
      await refreshAllOrders();
    } else if (date === "lastWeek") {
      setDateQuickPick("lastWeek");
      setStartDate(today(getLocalTimeZone()).subtract({ weeks: 1 }));
      setEndDate(today(getLocalTimeZone()));
      await refreshAllOrders();
    } else if (date === "lastMonth") {
      setDateQuickPick("lastMonth");
      setStartDate(today(getLocalTimeZone()).subtract({ months: 1 }));
      setEndDate(today(getLocalTimeZone()));
      await refreshAllOrders();
    }
  };

  const totals = getTotals(groupedOrders);

  return (
    <div
      className={`vFlex justify-start gap-5 h-screen px-2 md:px-5 py-5 overflow-y-auto bg-white!`}
    >
      <Heading title={t("reports")} />

      {/* Date picking */}
      <div className={`vFlex gap-2`}>
        <div className={`vFlex md:hFlex gap-2`}>
          <div className={`hFlex gap-2 w-fit`}>
            <ReportDate initialDate={startDate} onDateChange={setStartDate} />
            <ReportDate initialDate={endDate} onDateChange={setEndDate} />
          </div>

          <button
            className={`btn bg-primary text-sm`}
            onClick={async () => {
              setDateQuickPick("");
              await refreshAllOrders();
            }}
          >
            {t("createReport")}
          </button>
        </div>

        {/* Quick pick */}
        <div className={`hFlex gap-2`}>
          <button
            onClick={() => handleQuickDatePick("today")}
            className={`btn bg-primary text-[10px] font-semibold ${dateQuickPick === "today" ? "opacity-100" : "opacity-50"}`}
          >
            {t("today")}
          </button>
          <button
            onClick={() => handleQuickDatePick("yesterday")}
            className={`btn bg-primary text-[10px] font-semibold ${dateQuickPick === "yesterday" ? "opacity-100" : "opacity-50"}`}
          >
            {t("yesterday")}
          </button>
          <button
            onClick={() => handleQuickDatePick("lastWeek")}
            className={`btn bg-primary text-[10px] font-semibold ${dateQuickPick === "lastWeek" ? "opacity-100" : "opacity-50"}`}
          >
            {t("lastWeek")}
          </button>
          <button
            onClick={() => handleQuickDatePick("lastMonth")}
            className={`btn bg-primary text-[10px] font-semibold ${dateQuickPick === "lastMonth" ? "opacity-100" : "opacity-50"}`}
          >
            {t("lastMonth")}
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="hFlex ps-10">
        <input
          type="text"
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={t("searchProducts")}
          className={`pt-2.5 pb-2 px-5 rounded-3xl focus:outline-primary/50 min-[425px]:w-75 sm:w-1/2 lg:w-1/3 w-4/5 bg-white
          dark:bg-third/5 border dark:border-none`}
        />
        <button className="relative inset-e-10 bg-primary p-[9.5px] rounded-full">
          {svgSearch}
        </button>
      </div>

      {startDate && endDate && (
        <Link
          href={printPageURL}
          target="_blank"
          className={`btn bg-third/20 border-third/30 border! hFlex gap-2 w-fit! ${
            !startDate || (!endDate && "cursor-not-allowed")
          }`}
        >
          <span>{svgPrint(17, 17, primary)}</span>
          <p className={`font-medium text-third`}>{t("printReport")}</p>
        </Link>
      )}

      {/* Totals */}
      <div
        className={`vFlex bg-gray-50 text-gray-400 text-xs md:text-sm rounded-lg border py-2 md:w-96`}
      >
        <p className={`text-third font-bold mb-4`}>
          {prettyDate(startDate?.toString() || "")} -{" "}
          {prettyDate(endDate?.toString() || "")}
        </p>

        <TotalsRows
          title={t("all")}
          total1={totals.all}
          total2={totals.allItems}
          total3={totals.allAmount}
          isBorder
        />
        <TotalsRows
          title={t("Knet")}
          total1={totals.Knet}
          total2={totals.KnetItems}
          total3={totals.KnetAmount}
        />
        <TotalsRows
          title={t("VorM")}
          total1={totals.VorM}
          total2={totals.VorMItems}
          total3={totals.VorMAmount}
        />
        <TotalsRows
          title={t("cash")}
          total1={totals.cash}
          total2={totals.cashItems}
          total3={totals.cashAmount}
        />
      </div>

      <div className={`hFlex justify-start`}>
        <FilterByCategory handleCategorySelect={handleCategorySelect} />
      </div>

      {isAllOrdersLoading ? (
        Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className={`vFlex`}>
            <LoadingCard style={`h-20 w-full`} />
          </div>
        ))
      ) : !allOrders ||
        !groupedOrders ||
        allOrders.length === 0 ||
        groupedOrders.length === 0 ? (
        <div className={`vFlex gap-6 h-96`}>
          <span className="scale-75 md:scale-100!">{svgNoOrders}</span>

          <p className={`hFlex flex-wrap gap-1 text-third text-xl font-bold`}>
            <span>{t("noOrders")}</span>
            <span className={`underline`}>{startDate?.toString()}</span>-
            <span className={`underline`}>{endDate?.toString()}</span>
          </p>

          {currentCategories.length > 0 && (
            <div className={`hFlex gap-1`}>
              <p className={`text-primary`}>{t("usedFilters")}:</p>

              {currentCategories.map((category) => (
                <div
                  key={category.id}
                  className={`hFlex gap-1 btn px-2 py-0.5 text-xs border border-primary/50 text-primary cursor-default`}
                >
                  <p>{isArabic ? category.name_ar : category.name_en}</p>
                </div>
              ))}
            </div>
          )}

          {searchTerm.length > 0 && (
            <p className={`text-primary`}>
              {t("searchTerm")}: {searchTerm}
            </p>
          )}
        </div>
      ) : (
        groupedOrders.slice(0, visibleCount).map((groupedOrder, index) => {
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
                        .sort((a, b) =>
                          a.created_at.localeCompare(b.created_at),
                        )
                        .map((oi, idx) => (
                          <tr
                            key={idx}
                            className={`hFlex xl:justify-between! p-2 gap-2 border rounded-md last:mb-1 bg-gray-50 font-bold text-gray-500/90`}
                          >
                            <td className={`text-wrap w-full lg:w-[40%]`}>
                              {isArabic ? oi.meal_name_ar : oi.meal_name_en}
                            </td>

                            <td
                              className={`text-wrap w-full lg:w-[20%] text-center`}
                            >
                              {isArabic
                                ? oi.meal_categories_ar
                                : oi.meal_categories_en}
                            </td>

                            <td
                              className={`text-wrap w-full lg:w-[8%] text-center whitespace-nowrap hFlex gap-1 justify-start`}
                            >
                              <span>{oi.quantity} * </span>
                              <DiscountedPrice
                                discount={oi.order_item_discount}
                                price={oi.order_item_price}
                              />
                            </td>

                            <td
                              className={`text-wrap w-full lg:w-[7%] text-center whitespace-nowrap`}
                            >
                              {capitalizeFirstLetter(oi.payment_method)}
                            </td>

                            <td
                              className={`text-wrap w-full lg:w-[7%] text-center whitespace-nowrap`}
                            >
                              {paymentStatus(oi.payment_status)}
                            </td>

                            <td
                              className={`text-wrap w-full lg:w-[7%] text-center whitespace-nowrap`}
                            >
                              {orderStatus(oi.status)}
                            </td>

                            <td
                              className={`text-wrap w-full lg:w-[7%] text-center whitespace-nowrap`}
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
        })
      )}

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
