import type { Metadata } from "next";
import MenuSection from "@/components/MenuSection";
import AnimatedReveal from "@/components/motion/Animatedreveal";
import AnimatedText from "@/components/motion/Animatedtext";
import { getProductsByCategory } from "@/server/db/products";
import LottieHandler from "@/utils/LottieHandler";

interface MenuPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: MenuPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === "ar";

  const title = isArabic ? "قائمة الطعام" : "Menu";
  const description = isArabic
    ? "تصفح قائمة الطعام الكاملة واختر وجباتك المفضلة مع الإضافات والأحجام بسهولة."
    : "Browse our full food menu and customize your favorite meals with sizes and extras.";

  return {
    title,
    description,
  };
}

const MenuPage = async () => {
  const categories = await getProductsByCategory();

  return (
    <section className="w-full">
      {categories.length > 0 ? (
        categories.map((category) => (
          <section
            key={category.id}
            aria-label={category.name}
            className="section-gap"
          >
            <div className="container text-center">
              <AnimatedText
                text={category.name}
                className="text-red-600 font-bold text-4xl italic mb-4"
              />

              <AnimatedReveal className="text-gray-700 text-sm capitalize mb-10">
                {category.description}
              </AnimatedReveal>

              <MenuSection items={category.products} />
            </div>
          </section>
        ))
      ) : (
        <div
          aria-live="polite"
          aria-label="popular categories status"
          className="max-w-xs mx-auto flex items-center justify-center min-h-[calc(100vh-64px)]"
        >
          <LottieHandler type="empty" message="No categories found" />
        </div>
      )}
    </section>
  );
};

export default MenuPage;
