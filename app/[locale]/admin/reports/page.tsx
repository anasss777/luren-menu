"use client";

import Heading from "@/components/Common/Heading";
import DiscountedPrice from "@/components/DiscountedPrice";
import { svgLoading } from "@/components/svgPaths";
import { useMenu } from "@/context/MenuContext";
import { groupOrdersByDate, prettyDate } from "@/utils/common";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { useInView } from "react-intersection-observer";

const ReportsPage = () => {
  const t = useTranslations("admin");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { allOrders, isAllOrdersLoading, refreshAllOrders } = useMenu();
  const [firstMount, setFirstMount] = useState(true);

  const groupedOrders = useMemo(() => {
    if (!allOrders) return [];

    return groupOrdersByDate(allOrders);
  }, [allOrders]);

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
    setTimeout(() => {
      setFirstMount(false);
    }, 10000);
  }, []);

  if (isAllOrdersLoading && firstMount) {
    return <div>Loading...</div>;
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

      {/* {allOrders.map((order, index) => {
        return (
          <div key={index} className={`hFlex justify-between w-120 border`}>
            <p>{order.order_number}</p>
            <p>{order.meal_name_ar}</p>
          </div>
        );
      })} */}

      {groupedOrders.slice(0, visibleCount).map((groupedOrder, index) => {
        const orderFirstItem = groupedOrder.orderItem[0];

        return (
          <div
            key={index}
            className={`vFlex lg:hFlex lg:flex-row-reverse gap-2 px-2 lg:px-0 items-start!`}
          >
            <div
              className={`vFlex items-start gap-2 h-fit border rounded-xl p-2`}
            >
              <div className={`hFlex justify-between`}>
                <p>{prettyDate(groupedOrder.date)}</p>
                <p>{orderFirstItem.order_number}</p>
                <p>
                  <DiscountedPrice
                    discount={orderFirstItem.order_discount}
                    price={orderFirstItem.order_price}
                  />
                </p>
                <p>
                  {orderFirstItem.address.includes("Table #") &&
                    orderFirstItem.address}
                </p>
              </div>

              <div className={`w-full overflow-auto rounded-md`}>
                <table className={`w-full`}>
                  <tbody
                    className={`bg-third/5 border border-primary/50 rounded-md`}
                  >
                    {groupedOrder.orderItem
                      .sort((a, b) => a.created_at.localeCompare(b.created_at))
                      .map((oi, idx) => (
                        <tr
                          key={idx}
                          className={`hFlex xl:justify-between! p-2 gap-2 text-xs md:text-base border rounded-md bg-gray-100
                        border-gray-300 dark:border-gray-500/20 last:mb-1`}
                        >
                          <td className={`text-wrap`}>{oi.meal_name_ar}</td>
                          <td className={`text-wrap`}>
                            {oi.customer_username}
                          </td>
                          <td className={`text-wrap`}>{oi.delivery_method}</td>
                          <td className={`text-wrap`}>
                            {oi.meal_categories_ar}
                          </td>
                          <td className={`text-wrap`}>
                            <DiscountedPrice
                              discount={oi.meal_discount}
                              price={oi.meal_price}
                            />
                          </td>
                          <td className={`text-wrap`}>{oi.payment_method}</td>
                          <td className={`text-wrap`}>{oi.payment_status}</td>
                          <td className={`text-wrap`}>{oi.quantity}</td>
                          <td className={`text-wrap`}>{oi.status}</td>
                          <td className={`text-wrap`}>
                            {prettyDate(oi.created_at)}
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
