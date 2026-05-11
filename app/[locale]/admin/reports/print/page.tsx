"use client";

import Heading from "@/components/Common/Heading";
import LoadingCard from "@/components/Common/LoadingCard";
import TotalsRows from "@/components/Common/TotalsRows";
import DiscountedPrice from "@/components/DiscountedPrice";
import { svgNoOrders } from "@/components/svgPaths";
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
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

const PrintReportsPage = () => {
  const searchParams = useSearchParams();
  const t = useTranslations("admin");
  const p = useTranslations("profile");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { allOrders, isAllOrdersLoading, categories } = useMenu();
  const startDate = searchParams.get("start");
  const endDate = searchParams.get("end");
  const categoriesIDs = searchParams.get("categories_ids");
  const selectedCategories = categoriesIDs?.split(",").map(Number);
  const searchTerm = searchParams.get("search_term");

  const currentCategories = categories.filter((c) =>
    selectedCategories?.includes(c.id),
  );

  const groupedOrders = useMemo(() => {
    if (!allOrders || !startDate || !endDate) return [];

    // Convert DateValue to JS Date
    const start = new Date(startDate);
    const end = new Date(endDate);

    // Optional: include the full end day
    end.setHours(23, 59, 59, 999);

    let filteredOrders = allOrders;

    filteredOrders = allOrders.filter((order) => {
      const orderDate = new Date(order.created_at);

      return orderDate >= start && orderDate <= end;
    });

    if (selectedCategories && selectedCategories?.length > 0) {
      filteredOrders = filteredOrders.filter((order) =>
        stringToArray(order.meal_categories_ids)?.some((category) =>
          selectedCategories?.includes(Number(category)),
        ),
      );
    }

    if (searchTerm) {
      filteredOrders = searchOrders(searchTerm, filteredOrders);
    }

    return groupOrdersByDate(filteredOrders);
  }, [allOrders, startDate, endDate, selectedCategories, searchTerm]);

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

  const totals = getTotals(groupedOrders);

  return (
    <div
      className={`vFlex justify-start gap-5 h-full min-h-screen px-2 md:px-5 py-5 overflow-y-auto bg-white!`}
    >
      <Heading title={t("reports")} />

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

          {searchTerm && searchTerm?.length > 0 && (
            <p className={`text-primary`}>
              {t("searchTerm")}: {searchTerm}
            </p>
          )}
        </div>
      ) : (
        groupedOrders.map((groupedOrder, index) => {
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
    </div>
  );
};

export default PrintReportsPage;
