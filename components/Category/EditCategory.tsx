"use client";

import CustomHead from "@/components/Common/CustomHead";
import { svgEdit } from "@/components/svgPaths";
import { useMenu } from "@/context/MenuContext";
import { Category } from "@/types/category";
import { updateCategory } from "@/utils/category";
import { Button, Input, Label, Modal, toast } from "@heroui/react";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";

type Props = {
  category: Category;
};

const EditCategory = ({ category }: Props) => {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("admin");
  const [nameAr, setNameAr] = useState("");
  const [nameEn, setNameEn] = useState("");
  const { categories, refreshCategories } = useMenu();

  const categoryArExist = categories.some(
    (c) => c.name_ar.toLowerCase() === nameAr.toLowerCase(),
  );
  const categoryArSame =
    category.name_ar.toLowerCase() === nameAr.toLowerCase();
  const categoryEnExist = categories.some(
    (c) => c.name_en.toLowerCase() === nameEn.toLowerCase(),
  );
  const categoryEnSame =
    category.name_en.toLowerCase() === nameEn.toLowerCase();

  const canSubmit =
    nameAr.trim() !== "" &&
    nameEn.trim() !== "" &&
    (!categoryArSame || !categoryEnSame) &&
    (!categoryArExist || !categoryEnExist);

  const handleSubmit = useCallback(async () => {
    if (!canSubmit || !category) return;

    toast.promise(
      updateCategory({
        id: category.id,
        name_ar: nameAr,
        name_en: nameEn,
      }).then(async () => {
        await refreshCategories();
      }),
      {
        loading: t("editing"),
        success: t("editSuccess"),
        error: t("error"),
      },
    );
  }, [canSubmit, category, nameAr, nameEn, t, refreshCategories]);

  useEffect(() => {
    setNameAr(category.name_ar);
    setNameEn(category.name_en);
  }, [category.name_ar, category.name_en]);

  return (
    <>
      <CustomHead title={t("addNewCategory")} description={t("Description")} />

      <Modal>
        <Modal.Trigger>
          <button
            className={`bg-primary/10 border border-primary/50 p-1 rounded-lg cursor-pointer`}
          >
            {svgEdit}
          </button>
        </Modal.Trigger>

        <Modal.Backdrop>
          <Modal.Container placement="center">
            <Modal.Dialog className="sm:max-w-90 vFlex gap-2">
              <Modal.CloseTrigger />

              <Modal.Header className={`vFlex`}>
                <Modal.Heading className={`text-primary text-2xl font-bold`}>
                  {t("EditCategory")}
                </Modal.Heading>
              </Modal.Header>

              <Modal.Body className={`vFlex gap-2`}>
                <div className={`vFlex gap-2 p-1`}>
                  {/* Name in Arabic */}
                  <div className={`vFlex gap-px`}>
                    <Label
                      className={`hFlex justify-start text-third text-xs ps-2`}
                    >
                      {t("descriptionAr")}
                    </Label>
                    <Input
                      placeholder={t("nameAr")}
                      variant="secondary"
                      dir="rtl"
                      value={nameAr}
                      onChange={(e) => setNameAr(e.target.value)}
                      className={`rounded-xl outline-none ring ring-third/30 focus:ring-third w-full
                    ${!isArabic && "text-right placeholder:text-left"}`}
                    />

                    {categoryArExist && !categoryArSame && (
                      <p
                        className={`hFlex justify-start text-[10px] ps-2 text-warning`}
                      >
                        {t("categoryExist")}
                      </p>
                    )}
                  </div>

                  {/* Name in English */}
                  <div className={`vFlex gap-px`}>
                    <Label
                      className={`hFlex justify-start text-third text-xs ps-2`}
                    >
                      {t("descriptionEn")}
                    </Label>

                    <Input
                      placeholder={t("nameEn")}
                      variant="secondary"
                      dir="ltr"
                      value={nameEn}
                      onChange={(e) => setNameEn(e.target.value)}
                      className={`rounded-xl outline-none ring ring-third/30 focus:ring-third w-full
                        ${isArabic && "placeholder:text-right"}`}
                    />

                    {categoryEnExist && !categoryEnSame && (
                      <p
                        className={`hFlex justify-start text-[10px] ps-2 text-warning`}
                      >
                        {t("categoryExist")}
                      </p>
                    )}
                  </div>
                </div>
              </Modal.Body>

              <Modal.Footer className={`hFlex`}>
                {/* Submit button */}
                <Button
                  isDisabled={!canSubmit}
                  slot="close"
                  onPress={handleSubmit}
                  className={`btn mx-auto bg-primary transition-all duration-300 ease-linear ${
                    !canSubmit
                      ? "cursor-not-allowed! bg-primary/50 dark:text-gray-500 text-gray-300"
                      : "hover:bg-primary/70"
                  }`}
                >
                  <span className={`flex flex-row items-center gap-1`}>
                    {t("edit")}
                  </span>
                </Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
  );
};

export default EditCategory;
