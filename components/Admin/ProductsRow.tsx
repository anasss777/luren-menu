import React from "react";
import { createSharedPathnamesNavigation } from "next-intl/navigation";
import { useLocale, useTranslations } from "next-intl";
import { svgDelete, svgEdit } from "../svgPaths";
import Swal from "sweetalert2";
import Image from "next/image";
const locales = ["ar", "en"];
const { Link } = createSharedPathnamesNavigation({ locales });
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Product } from "@/types/product";
import { deleteProduct } from "@/utils/product";

type Props = {
  product: Product;
};

const ProductsRow = ({ product }: Props) => {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("admin");

  const handleDeleteProduct = () => {
    Swal.fire({
      title: t("sure"),
      text: t("deleteProductWarning"),
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#4682b4",
      cancelButtonText: t("cancel"),
      confirmButtonText: t("yesDelete"),
    }).then((result) => {
      if (result.isConfirmed) {
        deleteProduct(product);
        toast.success(t("productDeleted"));
        setTimeout(() => {
          location.reload();
        }, 5000);
      }
    });
  };

  return (
    <>
      <ToastContainer />
      <tr className="my-4">
        <td
          className={`text-gray-400 text-center py-4 flex items-center justify-center`}
        >
          <Image
            src={product.image || "/images/demo.png"}
            alt={isArabic ? product?.nameAr : product?.nameEn}
            height={500}
            width={500}
            className={`object-scale-down h-12 w-fit rounded-md shadow-md`}
          />
        </td>
        <td className={`text-gray-400 text-center py-3 w-fit`}>
          {isArabic ? product?.nameAr : product?.nameEn}
        </td>
        <td className={`text-gray-400 text-center py-3 w-fit`}>
          {product.categories
            ?.map((category) =>
              isArabic ? category?.nameAr : category?.nameEn
            )
            .join(", ")}
        </td>
        <td className={`text-gray-400 text-center py-3 w-fit`}>
          {isArabic ? product?.descriptionAr : product?.descriptionEn}
        </td>
        <td className={`text-gray-400 text-center py-3 w-fit`}>
          {product?.createdAt.toDate().toLocaleDateString()}
        </td>
        <td className={`text-gray-400 text-center py-3 w-fit`}>
          {product?.isActive ? <p>{t("active")}</p> : <p>{t("notActive")}</p>}
        </td>
        <td
          className={`flex flex-row justify-center items-center gap-1 text-gray-400 py-[35px]`}
        >
          <Link
            href={`/admin/product/edit/${product?.productId}`}
            locale={locale}
            className={`bg-primary/20 border border-primary p-1 rounded-md`}
          >
            {svgEdit}
          </Link>

          <button
            onClick={handleDeleteProduct}
            className={`bg-primary/20 border border-primary p-1 rounded-md`}
          >
            {svgDelete}
          </button>
        </td>
      </tr>
    </>
  );
};

export default ProductsRow;
