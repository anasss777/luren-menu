"use client";

import { useTranslations } from "next-intl";
import { svgExternalLink, svgLoadingSmall } from "../svgPaths";
import Link from "next/link";
import { FullOrder } from "@/types/orders";

type Props = {
  groupedOrder: {
    orderId: string;
    orderItem: FullOrder[];
  };
};

type PaymentStatus =
  | "pending"
  | "paid"
  | "failed"
  | "expired"
  | "payment_cancelled"
  | "declined_by_deema"
  | "partially_captured"
  | "authorized"
  | "fully_refunded"
  | "partially_refunded"
  | "unknown";

const statusClasses = {
  paid: "border-green-500 bg-green-500/20 text-green-500",

  partially_captured: "border-blue-500 bg-blue-500/20 text-blue-500",
  authorized: "border-blue-500 bg-blue-500/20 text-blue-500",

  pending: "border-yellow-500 bg-yellow-500/20 text-yellow-600",

  expired: "border-red-500 bg-red-500/20 text-red-500",
  failed: "border-red-500 bg-red-500/20 text-red-500",
  payment_cancelled: "border-red-500 bg-red-500/20 text-red-500",
  declined_by_deema: "border-red-500 bg-red-500/20 text-red-500",

  fully_refunded: "border-gray-500 bg-gray-500/20 text-gray-400",
  partially_refunded: "border-gray-500 bg-gray-500/20 text-gray-400",
  unknown: "border-gray-500 text-gray-400",
};

const PaymentStatus = ({ groupedOrder }: Props) => {
  const t = useTranslations("profile");
  const paymentStatus = groupedOrder?.orderItem[0]
    ?.payment_status as PaymentStatus;

  return (
    <p
      className={`h-fit w-fit px-2 p-1 text-xs rounded-full border border-gray-200 ${statusClasses[paymentStatus]}`}
    >
      {paymentStatus === "pending" ? (
        <Link
          href={groupedOrder.orderItem[0].paymentURL}
          target="_blank"
          className={`flex flex-row justify-center items-center gap-1 ${
            groupedOrder?.orderItem[0]?.payment_method === "cash" &&
            "pointer-events-none"
          }`}
        >
          {t("pending")}
          {groupedOrder?.orderItem[0]?.payment_method !== "cash" &&
            svgExternalLink}
        </Link>
      ) : paymentStatus === "paid" ? (
        t("paid")
      ) : paymentStatus === "failed" ? (
        t("failed")
      ) : paymentStatus === "expired" ? (
        t("expired")
      ) : paymentStatus === "payment_cancelled" ? (
        t("paymentCancelled")
      ) : paymentStatus === "declined_by_deema" ? (
        t("declinedByDeema")
      ) : paymentStatus === "partially_captured" ? (
        t("partiallyCaptured")
      ) : paymentStatus === "authorized" ? (
        t("authorized")
      ) : paymentStatus === "fully_refunded" ? (
        t("fullyRefunded")
      ) : paymentStatus === "partially_refunded" ? (
        t("partiallyRefunded")
      ) : paymentStatus === "unknown" ? (
        t("unknown")
      ) : groupedOrder?.orderItem[0]?.payment_method === "cash" ? (
        paymentStatus
      ) : (
        svgLoadingSmall
      )}
    </p>
  );
};

export default PaymentStatus;
