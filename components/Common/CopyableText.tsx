import { useState } from "react";
import { svgCopyGray, svgTickGray } from "../svgPaths";
import { useLocale } from "next-intl";

export default function CopyableText({ text }: { text: string }) {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <span
      onClick={(e) => e.stopPropagation()}
      className="flex items-center gap-2 text-gray-500"
    >
      <button
        onClick={handleCopy}
        className="p-1 rounded-md border border-gray-200 dark:border-gray-500/50 hover:bg-black/5 dark:hover:bg-white/20 transition-all
        duration-300 ease-linear cursor-pointer"
        title={isArabic ? "نسخ" : "Copy"}
      >
        {copied ? <span>{svgTickGray}</span> : <span>{svgCopyGray}</span>}
      </button>
    </span>
  );
}
