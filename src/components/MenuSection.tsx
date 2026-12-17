import { productWithRelations } from "@/types/product";
import MenuItem from "./MenuItem";
import LottieHandler from "@/utils/LottieHandler";
import { useLocale, useTranslations } from "next-intl";
import MotionSection from "./motion/MotionSection";

type MenuSectionProps = {
  items: productWithRelations[];
  prioritizeFirstImage?: boolean;
};

const MenuSection = ({
  items,
  prioritizeFirstImage = false,
}: MenuSectionProps) => {
  const t = useTranslations();
  const locale = useLocale();
  const listLabel = locale === "ar" ? "قائمة المنتجات" : "Menu items";

  return items.length > 0 ? (
    <ul
      aria-label={listLabel}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
    >
      {items.map((item, idx) => (
        <li key={item.id} className="h-full">
          <MotionSection index={idx} className="h-full">
            <MenuItem
              item={item}
              priority={prioritizeFirstImage && idx === 0}
            />
          </MotionSection>
        </li>
      ))}
    </ul>
  ) : (
    <div
      aria-live="polite"
      aria-label="popular Products status"
      className="w-full max-w-xs mx-auto py-20"
    >
      <LottieHandler type="empty" message={t("noProductsFound")} />
    </div>
  );
};

export default MenuSection;
