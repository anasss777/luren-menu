"use client";

import { useLocale, useTranslations } from "next-intl";
import React, { useEffect, useState } from "react";
import { svgDelete, svgEdit } from "@/components/svgPaths";
import { Category } from "@/types/category";
import {
  deleteCategory,
  reorderCategories,
  updateCategory,
} from "@/utils/category";
import Swal from "sweetalert2";
import Loading from "@/components/Common/Loading";
import { Link } from "@/i18n/routing";
import CustomHead from "@/components/Common/CustomHead";
import { useMenu } from "@/context/MenuContext";
import { Reorder } from "framer-motion";
import Heading from "@/components/Common/Heading";
import AddCategory from "@/components/Category/AddCategory";
import { computeCategoriesOrder } from "@/utils/common";

const AdminCategorytPage = () => {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("admin");
  const { categories, isCategoriesLoading, refreshCategories } = useMenu();
  const [updatedCategories, setUpdatedCategories] = useState<Category[]>([]);

  const handleReorder = async (categories: Category[]) => {
    setUpdatedCategories(categories);
    await reorderCategories(computeCategoriesOrder(categories));

    await refreshCategories();
  };

  const handleDeleteCategory = (category: Category) => {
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
        await deleteCategory(category);
        const categoriesAfterDelete = categories.filter((i) => i !== category);
        setUpdatedCategories(categoriesAfterDelete);
        await reorderCategories(computeCategoriesOrder(categoriesAfterDelete));
        await refreshCategories();
      }
    });
  };

  useEffect(() => {
    setUpdatedCategories(
      categories?.sort((a, b) => a.sort_order - b.sort_order) || [],
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCategoriesLoading]);

  if (categories.length === 0) {
    return <Loading />;
  }

  return (
    <>
      <CustomHead title={t("categories")} description={t("Description")} />

      <div
        className={`flex flex-col gap-2 w-full h-screen px-5 py-5 overflow-y-auto`}
      >
        <Heading title={t("categories")} />

        {/* Button to add new Category */}
        <AddCategory />

        <div className={`w-full ${isArabic && "rtl"}`}>
          <Reorder.Group
            values={updatedCategories}
            onReorder={handleReorder}
            style={{ width: "100%" }}
          >
            {/* Categories list */}
            {updatedCategories
              .sort((a, b) => a.sort_order - b.sort_order)
              .map((category, index) => (
                <Reorder.Item value={category} key={category.id}>
                  <div
                    key={index}
                    className={`hFlex justify-between gap-4 btn border border-primary shadow-lg text-primary dark:text-third w-full my-2
                    p-2 ps-4 bg-white/5 backdrop-blur-md cursor-move`}
                  >
                    {/* Ordering and name */}
                    <div className={`hFlex justify-between gap-5`}>
                      {/* <p>{category.sort_order}</p> */}
                      <p className={`text-left`}>{category.name_en}</p>
                      <p className={`text-right`}>{category.name_ar}</p>
                    </div>

                    {/* Settings */}
                    <div className={`hFlex justify-end gap-1 w-fit`}>
                      <Link
                        href={`/admin/category/edit/${category.id}`}
                        locale={locale}
                        className={`bg-primary/10 border border-primary/50 p-1 rounded-lg`}
                      >
                        {svgEdit}
                      </Link>

                      <button
                        onClick={() => handleDeleteCategory(category)}
                        className={`bg-primary/10 border border-primary/50 p-1 rounded-lg cursor-pointer`}
                      >
                        {svgDelete}
                      </button>
                    </div>
                  </div>
                </Reorder.Item>
              ))}
          </Reorder.Group>
        </div>
      </div>
    </>
  );
};

export default AdminCategorytPage;
