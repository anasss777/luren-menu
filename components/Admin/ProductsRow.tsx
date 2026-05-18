"use client";

import { useLocale, useTranslations } from "next-intl";
import { svgDelete, svgEdit } from "../svgPaths";
import Swal from "sweetalert2";
import Image from "next/image";
import { deleteMeal } from "@/utils/product";
import { Link } from "@/i18n/routing";
import { Meal } from "@/types/meal";
import { useMenu } from "@/context/MenuContext";
import { prettyDate } from "@/utils/common";

type Props = {
  meal: Meal;
};

const MealsRow = ({ meal }: Props) => {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("admin");
  const { refreshMeals } = useMenu();

  const handleDeleteMeal = () => {
    Swal.fire({
      title: t("sure"),
      text: t("deleteProductWarning"),
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#4682b4",
      cancelButtonText: t("cancel"),
      confirmButtonText: t("yesDelete"),
    }).then(async (result) => {
      if (result.isConfirmed) {
        await deleteMeal(meal);
        await refreshMeals();
      }
    });
  };

  return (
    <tr className={`border-b border-gray-300 last:border-none`}>
      <td
        className={`h-32 w-32 text-gray-400 text-center flex items-center justify-center`}
      >
        <Image
          unoptimized
          src={meal.photo || "/images/demo.png"}
          alt={isArabic ? meal?.name_ar : meal?.name_en}
          height={500}
          width={500}
          className={`object-scale-down h-28 w-fit rounded-md shadow-m`}
        />
      </td>
      <td className={`text-gray-400 text-sm text-center w-fit`}>
        {isArabic ? meal?.name_ar : meal?.name_en}
      </td>
      <td className={`text-gray-400 text-sm text-center w-fit`}>
        {meal.categories
          ?.map((category) =>
            isArabic ? category?.name_ar : category?.name_en,
          )
          .join(", ")}
      </td>
      <td className={`text-gray-400 text-sm text-center w-fit`}>
        {isArabic ? meal?.description_ar : meal?.description_en}
      </td>
      <td className={`text-gray-400 text-sm text-center w-fit`}>
        {prettyDate(meal?.created_at)}
      </td>
      <td className={`text-gray-400 text-sm text-center w-fit`}>
        {meal?.price}
      </td>
      <td className={`text-gray-400 text-sm text-center w-fit`}>
        <p className={`vFlex`}>
          <span>
            {meal?.availability.includes("restaurant") &&
            meal?.availability.includes("online")
              ? `${t("restaurant")} - ${t("online")}`
              : meal?.availability.includes("restaurant")
                ? t("restaurant")
                : meal?.availability.includes("online")
                  ? t("online")
                  : "-"}
          </span>
        </p>
      </td>
      <td>
        <span className={`hFlex gap-1 text-gray-400`}>
          <Link
            href={`/admin/product/edit/${meal?.id}`}
            locale={locale}
            className={`bg-primary/10 border border-primary/50 p-1 rounded-lg cursor-pointer`}
          >
            {svgEdit}
          </Link>

          <button
            onClick={handleDeleteMeal}
            className={`bg-primary/10 border border-primary/50 p-1 rounded-lg cursor-pointer`}
          >
            {svgDelete}
          </button>
        </span>
      </td>
    </tr>
  );
};

export default MealsRow;
