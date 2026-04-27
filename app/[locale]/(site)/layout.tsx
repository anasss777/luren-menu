import "@/styles/globals.css";
import { Noto_Kufi_Arabic } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { AuthProvider } from "@/context/AuthContext";
import { MenuProvider } from "@/context/MenuContext";
import Footer from "@/components/Footer";
import Head from "./Head";
import Header from "@/components/Header";
import { Toast } from "@heroui/react";

const notoKufiArabic = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default async function LocaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  return (
    <html lang={locale}>
      <Head />

      <body
        className={`${
          notoKufiArabic.className
        } dark:bg-darkBg bg-gray-50 flex flex-col min-h-screen font-tajawal! ${
          locale === "ar" && "rtl"
        }`}
      >
        <AuthProvider>
          <MenuProvider>
            {/* <Providers> */}
            <NextIntlClientProvider>
              <Toast.Provider />

              <Header />
              <main className="grow">{children}</main>
              <Footer />
            </NextIntlClientProvider>
            {/* </Providers> */}
          </MenuProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
