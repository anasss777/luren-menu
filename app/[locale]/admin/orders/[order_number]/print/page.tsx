"use client";

import LoadingCard from "@/components/Common/LoadingCard";
import { useAuthContext } from "@/context/AuthContext";
import { useMenu } from "@/context/MenuContext";
import { prettyDateAndTimeAmPm } from "@/utils/common";
import { useParams } from "next/navigation";
import { QRCodeCanvas } from "qrcode.react";

const PrintOrderPage = () => {
  const { order_number } = useParams();
  const parseOrderNum = order_number as string;
  const { allOrders, isAllOrdersLoading } = useMenu();
  const { allUsers } = useAuthContext();

  const currentOrder = allOrders.filter(
    (o) => o.order_number === parseOrderNum,
  );
  const firstOrder = currentOrder[0];

  if (isAllOrdersLoading) {
    return <LoadingCard style={`w-[80mm] h-96`} />;
  }

  return (
    <div className={`vFlex w-[80mm] font-mono text-xs border p-4 pb-2 ltr`}>
      <p className={`font-bold`}>Luren - The Lane Mall</p>

      <p>Dine-in / طاولات</p>
      <p>Table Number: {firstOrder.address.split("#")[1]}</p>

      <p className={`font-bold`}>Invoice: {firstOrder?.order_number}</p>

      <div className={`hFlex justify-between py-2`}>
        <div className={`vflex justify-start`}>
          <p className={`font-bold`}>
            Payment method:{" "}
            <span className={`font-normal`}>{firstOrder?.payment_method}</span>
          </p>
          <p className={`font-bold`}>
            Staff:{" "}
            <span className={`font-normal`}>
              {
                allUsers.find((user) => user.id === firstOrder.customer_id)
                  ?.name
              }
            </span>
          </p>
          <p className={`font-bold`}>
            Date:{" "}
            <span className={`font-normal`}>
              {prettyDateAndTimeAmPm(firstOrder?.created_at)}
            </span>
          </p>
        </div>

        <QRCodeCanvas
          value={`https://luren-menu.vercel.app/ar/admin/orders/${firstOrder?.order_number}/`}
          size={40}
        />
      </div>

      <div
        className={`hFlex justify-between font-bold border border-gray-400 p-0.5`}
      >
        <p className={`w-[55mm]`}>ITEM</p>
        <p className={`w-[7mm]`}>QTY</p>
        <p className={`w-[10mm]`}>AMOUNT</p>
      </div>

      <div className={`vFlex gap-y-2`}>
        {currentOrder.map((order) => (
          <div key={order.id} className={`hFlex justify-between p-0.5`}>
            <p className={`vFlex items-start w-[55mm] font-bold text-[10px]`}>
              <span>{order.meal_name_ar}</span>
              <span>{order.meal_name_en}</span>
            </p>
            <p className={`w-[7mm]`}>{order.quantity}</p>
            <p className={`w-[10mm]`}>{order.quantity * order.meal_price}</p>
          </div>
        ))}
      </div>

      <span className={`h-0.5 w-full bg-black`}></span>

      <div className={`hFlex justify-between`}>
        <div className={`vFlex items-start font-bold`}>
          <p>Total</p>
          <p>Discount</p>
          <p>Total After Discount</p>
        </div>

        <div className={`vFlex items-end font-bold`}>
          <p>{firstOrder.order_price}</p>
          <p>{firstOrder.order_discount || 0}</p>
          <p>
            {Number(firstOrder.order_price) -
              Number(firstOrder.order_discount || 0)}
          </p>
        </div>
      </div>

      <p className={`w-full text-center mt-2 border-t border-gray-400`}>
        {firstOrder.id}
      </p>
    </div>
  );
};

export default PrintOrderPage;
