"use client";

import CustomHead from "@/components/Common/CustomHead";
import { svgAdd } from "@/components/svgPaths";
import { useMenu } from "@/context/MenuContext";
import { createCategory } from "@/utils/category";
import { getCurrentDateTime } from "@/utils/common";
import { Button, Input, Label, Modal } from "@heroui/react";
import { useLocale, useTranslations } from "next-intl";
import React, { useCallback, useState } from "react";
import Swal from "sweetalert2";

const AddCategory = () => {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("admin");
  const [nameAr, setNameAr] = useState("");
  const [nameEn, setNameEn] = useState("");
  const { categories, refreshCategories } = useMenu();

  const canSubmit = nameAr.trim() !== "" && nameEn.trim() !== "";

  const handleSubmit = useCallback(async () => {
    if (!canSubmit) return;

    await createCategory({
      name_ar: nameAr,
      name_en: nameEn,
      sort_order: categories.length,
      created_at: getCurrentDateTime(),
    })
      .then(async () => {
        Swal.fire({
          position: "top-end",
          text: t("success"),
          width: 300,
          showConfirmButton: false,
          timer: 1500,
        });
        await refreshCategories();
        setNameAr("");
        setNameEn("");
      })
      .catch(() => {
        Swal.fire({
          position: "top-end",
          text: t("error"),
          width: 450,
          showConfirmButton: false,
          timer: 1500,
        });
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canSubmit, nameAr, nameEn, categories.length, t, locale]);

  return (
    <>
      <CustomHead title={t("addNewCategory")} description={t("Description")} />

      <Modal>
        <Button
          className={`btn bg-primary flex flex-row justify-center items-center gap-3`}
        >
          <span>{svgAdd}</span> {t("addNewCategory")}
        </Button>

        <Modal.Backdrop>
          <Modal.Container placement="center">
            <Modal.Dialog className="sm:max-w-90 vFlex gap-2">
              <Modal.CloseTrigger />

              <Modal.Header className={`vFlex`}>
                <Modal.Heading className={`text-primary text-2xl font-bold`}>
                  {t("addNewCategory")}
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
                    {t("add")}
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

export default AddCategory;
