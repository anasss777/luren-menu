import { Link } from "@/i18n/routing";
import React, { JSX } from "react";
import LoadingCard from "./LoadingCard";

type Props = {
  svgPath: JSX.Element;
  title: string;
  value: number;
  link: string;
};

const DataCard = ({ svgPath, title, value, link }: Props) => {
  return (
    <Link
      href={link}
      className="vFlex items-start justify-between w-32 h-28 p-2 rounded-2xl border border-primary/20 dark:border-primary/30
      shadow-md backdrop-blur-lg bg-linear-to-bl from-primary/10 via-white to-primary/30 dark:bg-linear-to-bl
      dark:from-white/15 dark:via-white/5 dark:to-white/10"
    >
      <div
        className="p-2 bg-linear-to-br from-green-600/20 via-green-600/5 to-green-600/20 border border-third/50
        backdrop-blur-md rounded-lg w-fit"
      >
        {svgPath}
      </div>

      <p className="text-xs font-bold text-primary/60 uppercase tracking-wider">
        {title}
      </p>
      {value ? (
        <p className="text-2xl font-bold text-shadow-sm text-third">{value}</p>
      ) : (
        <LoadingCard style={`h-5 w-20 rounded-sm`} />
      )}
    </Link>
  );
};

export default DataCard;
