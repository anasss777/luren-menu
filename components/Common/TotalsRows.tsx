import { useLocale, useTranslations } from "next-intl";

type Props = {
  total1: number;
  total2: number;
  total3: string;
  title: string;
  isBorder?: boolean;
};
const TotalsRows = ({ total1, total2, total3, title, isBorder }: Props) => {
  const t = useTranslations("admin");
  const locale = useLocale();
  const isArabic = locale === "ar";

  return (
    <div className={`hFlex px-2`}>
      <p
        className={`hFlex justify-between gap-1 px-2 ${isBorder && "border rounded-lg bg-gray-200"}`}
      >
        <span
          className={`hFlex w-1/3 gap-0.5 justify-start items-baseline font-semibold`}
        >
          <span className={`text-gray-600`}>{title}:</span>
          <span className={`text-gray-400`}>{total1}</span>
        </span>

        <span
          className={`hFlex w-1/3 gap-0.5 justify-start items-baseline font-semibold`}
        >
          <span className={`text-gray-600`}>{t("meals2")}:</span>
          <span className={`text-gray-400`}>{total2}</span>
        </span>

        <span
          className={`hFlex w-1/3 gap-0.5 justify-start items-baseline font-semibold`}
        >
          <span className={`text-gray-400`}>{total3}</span>
          <span className={`text-[8px] font-normal`}>
            {isArabic ? "د.ك" : "K.D"}
          </span>
        </span>
      </p>
    </div>
  );
};

export default TotalsRows;
