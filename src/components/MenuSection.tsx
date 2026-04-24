import { productWithRelations } from "@/types/product";
import MenuItem from "./MenuItem";
import LottieHandler from "@/utils/LottieHandler";
import { useTranslations } from "next-intl";
import MotionSection from "./motion/MotionSection";

type MenuSectionProps = {
  items: productWithRelations[];
};

const MenuSection = ({ items }: MenuSectionProps) => {
  const t = useTranslations();

  return items.length > 0 ? (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {items.map((item, idx) => (
        <MotionSection key={item.id} index={idx}>
          <MenuItem key={item.id} item={item} />
        </MotionSection>
      ))}
    </ul>
  ) : (
    <div className="flex justify-center items-center text-center">
      <LottieHandler type="empty" message={t("noProductsFound")} />
    </div>
  );
};

export default MenuSection;
