import type { Metadata } from "next";
import About from "@/components/About";
import { getTranslations } from "next-intl/server";

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home.about" });

  const isArabic = locale === "ar";
  const title = t("aboutUs");
  const description = isArabic
    ? "تعرف على قصتنا ورؤيتنا في تقديم أشهى الوجبات الطازجة وتجربة طلب طعام سريعة وسهلة أونلاين."
    : "Discover our story and passion for serving fresh, delicious meals with a fast and seamless online food ordering experience.";

  return {
    title,
    description,
  };
}

const AboutPage = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
      <About />
    </div>
  );
};

export default AboutPage;
