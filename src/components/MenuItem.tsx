import { formatCurrency } from "@/utils/formatters";
import Image from "next/image";
import AddToCartButton from "./AddToCartButton";
import { productWithRelations } from "@/types/product";

type MenuItemProps = {
  item: productWithRelations;
  priority?: boolean;
};

const MenuItem = ({ item, priority = false }: MenuItemProps) => {
  return (
    <div className="p-6 rounded-lg text-center group bg-gray-50 hover:bg-white hover:shadow-md hover:shadow-black/25 transition-all h-full flex flex-col justify-between">
      <div>
        <div className="relative w-48 h-48 mx-auto">
          <Image
            src={item.image}
            className="object-cover rounded-full"
            alt={item.name}
            fill
            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 25vw"
            priority={priority}
          />
        </div>
        <div className="flex items-center justify-between gap-5 mb-4">
          <h3 className="font-semibold text-lg my-3 line-clamp-1 text-neutral-900">
            {item.name}
          </h3>
          <strong className="text-gray-800 shrink-0">
            {formatCurrency(item.basePrice)}
          </strong>
        </div>
        <p className="text-gray-700 text-sm line-clamp-1">{item.description}</p>
      </div>

      <AddToCartButton item={item} />
    </div>
  );
};

export default MenuItem;
