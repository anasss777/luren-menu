"use client";

import { svgLoading } from "@/components/svgPaths";
import { PaymentStatusResponse } from "@/types/paymentStatusRes";
import { getPaymentstatus } from "@/utils/myFatoorah";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import useSWR from "swr";
import SuccessfulOrder from "@/components/Order/SuccessfulOrder";
import FailedOrder from "@/components/Order/FailedOrder";
import InProgressOrder from "@/components/Order/InProgressOrder";
import Heading from "@/components/Common/Heading";
import { useAuthContext } from "@/context/AuthContext";
import { getOrdersByOrderNumber } from "@/utils/orders";
import { FullOrder } from "@/types/orders";

const OrderDynamicPage = () => {
  const { order_number } = useParams();
  const { user } = useAuthContext();
  const t = useTranslations("ordersPage");

  const { data, isLoading } = useSWR(
    user?.uid ? `orders-${order_number}-${user.uid}` : null, // ❌ don't fetch until ready
    async () => {
      // 1. Get the order(s)
      const orders = await getOrdersByOrderNumber(
        order_number as string,
        user!.uid,
      );

      if (!orders?.[0]) return { orders, paymentStatus: undefined };

      const { payment_method, payment_token } = orders[0];

      let paymentStatus: PaymentStatusResponse | undefined;

      // 2. Conditional fetching based on paymentMethod
      if (payment_method === "cash") {
        paymentStatus = undefined; // no fetch
      } else {
        paymentStatus = await getPaymentstatus(payment_token); // invoiceId = payment_token
      }

      return { orders, paymentStatus };
    },
    {
      revalidateOnFocus: false,
      revalidateIfStale: false,
      revalidateOnReconnect: false,
    },
  );

  if (!user || isLoading) {
    return (
      <div className="flex flex-col justify-center items-center gap-5 h-screen w-full">
        <span>{svgLoading}</span>
      </div>
    );
  }

  if (!data?.orders) {
    return (
      <div className="hFlex gap-1 h-screen">
        {t("orderNotFound")}
        <span className={`text-primary font-bold`}>{order_number}</span>
      </div>
    );
  }

  const { orders, paymentStatus } = data;

  return (
    <>
      <Heading title={t("title")} />

      {orders[0].payment_method === "cash" ? (
        <SuccessfulOrder orders={orders as FullOrder[]} /> // ✅ cash is always successful
      ) : paymentStatus && "Data" in paymentStatus ? (
        paymentStatus.Data?.InvoiceTransactions?.[0]?.TransactionStatus ===
        "Succss" ? (
          <SuccessfulOrder orders={orders as FullOrder[]} />
        ) : paymentStatus.Data?.InvoiceTransactions?.[0]?.TransactionStatus ===
          "Failed" ? (
          <FailedOrder orders={orders} />
        ) : (
          <InProgressOrder orders={orders} />
        )
      ) : (
        <InProgressOrder orders={orders} />
      )}
    </>
  );
};

export default OrderDynamicPage;
