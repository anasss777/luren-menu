// import "@/styles/globals.css";
// import { NextIntlClientProvider, useLocale, useMessages } from "next-intl";
// import { Noto_Kufi_Arabic } from "next/font/google";
// import { ReactNode } from "react";
// import { notFound } from "next/navigation";
// // import Head from "../(site)/Head";
// // import { Providers } from "../(site)/Provider";
// import Sidebar from "@/components/Admin/Sidebar";
// import MobileSidebar from "@/components/Admin/MobileSidebar";
// import { MenuProvider } from "@/context/MenuContext";
// import { AuthProvider } from "@/context/AuthContext";

// const notoKufiArabic = Noto_Kufi_Arabic({
//   subsets: ["arabic"],
//   weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
// });

// interface RootLayoutProps {
//   children: ReactNode;
//   params: {
//     locale: string;
//   };
// }

// export default function Layout({ children, params }: RootLayoutProps) {
//   const locale = useLocale();
//   const locales = ["en", "ar", "tr"];
//   const messages = useMessages();

//   if (!locales.includes(locale)) notFound();

//   return (
//     <html lang={locale}>
//       {/* <Head /> */}

//       <body
//         className={`${
//           notoKufiArabic.className
//         } dark:bg-darkBg bg-gray-50 flex flex-row min-h-screen ${
//           locale === "ar" && "rtl"
//         }`}
//       >
//         <MenuProvider>
//           <AuthProvider>
//             {/* <Providers> */}
//             <NextIntlClientProvider locale={locale} messages={messages}>
//               <Sidebar />
//               <main className="grow hidden md:flex justify-center items-center w-full">
//                 {children}
//               </main>

//               <div
//                 className={`flex flex-col justify-center items-center w-full md:hidden`}
//               >
//                 <MobileSidebar />
//                 <main className="grow justify-start items-start w-full">
//                   {children}
//                 </main>
//               </div>
//             </NextIntlClientProvider>
//             {/* </Providers> */}
//           </AuthProvider>
//         </MenuProvider>
//       </body>
//     </html>
//   );
// }

import { Noto_Kufi_Arabic } from "next/font/google";
import "@/styles/globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { AuthProvider } from "@/context/AuthContext";
import { MenuProvider } from "@/context/MenuContext";
import Sidebar from "@/components/Admin/Sidebar";
import MobileSidebar from "@/components/Admin/MobileSidebar";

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
      {/* <Head /> */}

      <body
        className={`${
          notoKufiArabic.className
        } dark:bg-darkBg bg-gray-50 flex flex-row min-h-screen ${
          locale === "ar" && "rtl"
        }`}
      >
        <MenuProvider>
          <AuthProvider>
            {/* <Providers> */}
            <NextIntlClientProvider>
              <Sidebar />
              <main className="grow hidden md:flex justify-center items-center w-full">
                {children}
              </main>

              <div
                className={`flex flex-col justify-center items-center w-full md:hidden`}
              >
                <MobileSidebar />
                <main className="grow justify-start items-start w-full">
                  {children}
                </main>
              </div>
            </NextIntlClientProvider>
            {/* </Providers> */}
          </AuthProvider>
        </MenuProvider>
      </body>
    </html>
  );
}
