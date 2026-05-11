"use client";

import DataCard from "@/components/Common/DataCard";
import Heading from "@/components/Common/Heading";
import {
  svgCategory,
  svgMenu,
  svgOrder,
  svgUsers,
  third,
} from "@/components/svgPaths";
import { useAuthContext } from "@/context/AuthContext";
import { useMenu } from "@/context/MenuContext";
import { groupByOrderNumber } from "@/utils/common";
import { useTranslations } from "use-intl";

const Overview = () => {
  const t = useTranslations("admin");
  const { meals, categories, allOrders } = useMenu();
  const { allUsers } = useAuthContext();

  return (
    <div
      className={`vFlex justify-start gap-5 h-screen px-0 md:px-5 py-5 overflow-y-auto`}
    >
      <Heading title={t("overview")} />

      <div className={`grid grid-cols-4 gap-2 sm:gap-8`}>
        <DataCard
          svgPath={svgUsers}
          title={t("users")}
          value={allUsers.length}
          link="/admin/users"
        />

        <DataCard
          svgPath={svgMenu}
          title={t("menu")}
          value={meals.length}
          link="/admin/product"
        />

        <DataCard
          svgPath={svgCategory}
          title={t("categories")}
          value={categories.length}
          link="/admin/category"
        />

        <DataCard
          svgPath={svgOrder(17, 17, third)}
          title={t("orders")}
          value={groupByOrderNumber(allOrders).length}
          link="/admin/orders"
        />
      </div>
    </div>
  );
};

export default Overview;
