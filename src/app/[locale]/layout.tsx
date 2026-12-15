import type { Metadata } from "next";
import { Cairo, Roboto } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./globals.css";
import Header from "@/components/header/Header";
import Footer from "@/components/Footer";
import NextAuthSessionProvider from "@/providers/NextAuthSessionProvider";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { getMessages } from "next-intl/server";
import { DOMAIN } from "@/utils/constants";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  preload: true,
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-cairo",
  preload: true,
});

interface LayoutParams {
  locale: string;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<LayoutParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === "ar";

  const titleDefault = isArabic
    ? "تطبيق طلب الطعام | اطلب أشهى الوجبات أونلاين"
    : "Food Ordering App | Order Delicious Meals Online";

  const titleTemplate = isArabic
    ? "%s | تطبيق طلب الطعام"
    : "%s | Food Ordering App";

  const description = isArabic
    ? "منصة سهلة وسريعة لطلب الطعام أونلاين؛ تصفح القوائم، اختر وجباتك المفضلة، خصص طلبك، وأتمم الدفع بسهولة من المنزل أو أثناء التنقل."
    : "The Food Ordering System is a cutting-edge, user-friendly platform designed to simplify ordering food online. Browse menus, customize orders, and pay seamlessly from home or on the go.";

  const canonicalPath = `/${locale}`;

  return {
    metadataBase: new URL(DOMAIN),
    title: {
      default: titleDefault,
      template: titleTemplate,
    },
    description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        ar: "/ar",
        en: "/en",
      },
    },
    icons: {
      icon: "/favicon-32x32.png",
    },
    openGraph: {
      type: "website",
      locale: isArabic ? "ar_EG" : "en_US",
      url: canonicalPath,
      siteName: isArabic ? "تطبيق طلب الطعام" : "Food Ordering App",
      title: titleDefault,
      description,
    },
  };
}

interface RootLayoutProps {
  children: React.ReactNode;
  params: Promise<LayoutParams>;
}

export default async function RootLayout({
  children,
  params,
}: RootLayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();
  const isArabic = locale === "ar";

  return (
    <NextAuthSessionProvider>
      <html
        lang={locale}
        dir={isArabic ? "rtl" : "ltr"}
        className={`${cairo.variable} ${roboto.variable}`}
      >
        <body className={isArabic ? cairo.className : roboto.className}>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <Header />
            <ToastContainer
              theme="colored"
              position="top-center"
              rtl={isArabic}
              aria-label={isArabic ? "إشعارات النظام" : "System notifications"}
            />
            <main className="min-h-[calc(100vh-64px)]">{children}</main>
            <Footer />
          </NextIntlClientProvider>
        </body>
      </html>
    </NextAuthSessionProvider>
  );
}
