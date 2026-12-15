import { orderWithProduct } from "@/types/product";
import { formatCurrency } from "@/utils/formatters";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import AnimatedText from "./motion/Animatedtext";
import MotionSection from "./motion/MotionSection";

interface OrderItemsWithProduct {
  order: orderWithProduct;
}

const OrderItems = async ({ order }: OrderItemsWithProduct) => {
  const t = await getTranslations("admin.orders");

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <AnimatedText
        text={t("orderDetailsTitle")}
        className="text-2xl italic text-center text-red-600 font-bold mb-6 uppercase"
      />

      <ul className="space-y-6">
        {order.products.map((item, index) => {
          const rawExtras = item.extras;
          const extras = Array.isArray(rawExtras)
            ? (rawExtras as {
                name: string;
                id: string;
                price: number;
                productId: string;
              }[])
            : [];

          const extrasTotal = extras.reduce(
            (total, extra) => total + (extra.price || 0),
            0,
          );

          const basePrice = item.product?.basePrice || 0;
          const totalPricePerItem =
            basePrice + (item.sizePrice || 0) + extrasTotal;

          return (
            <MotionSection
              index={index}
              key={item.id}
              className="border rounded-lg p-4"
            >
              <div className="flex gap-6 flex-wrap sm:flex-nowrap">
                <div className="relative w-24 h-24 shrink-0">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    className="object-contain rounded-full"
                  />
                </div>

                <div className="flex justify-between items-start w-full gap-4">
                  <div className="flex-1">
                    <h2 className="font-semibold text-lg text-neutral-900">
                      {item.product.name}
                    </h2>

                    <div className="flex items-start justify-between sm:justify-around flex-wrap gap-2 mt-1 text-sm text-gray-700">
                      <div className="space-y-1">
                        <div>
                          Base price: {formatCurrency(item.product.basePrice)}
                        </div>
                        {item.sizeName && (
                          <div>
                            <span>Size: </span>
                            {item.sizeName}
                            {item.sizePrice !== undefined &&
                              item.sizePrice !== null && (
                                <span className="ms-2">
                                  – {formatCurrency(item.sizePrice)}
                                </span>
                              )}
                          </div>
                        )}
                      </div>

                      {extras.length > 0 && (
                        <div>
                          <span>Extras:</span>
                          <ul className="ms-4 list-disc">
                            {extras.map((extra) => (
                              <li key={extra.id}>
                                {extra.name} – {formatCurrency(extra.price)}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="font-medium text-sm">
                        Quantity: <strong>{item.quantity}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="text-lg font-semibold text-neutral-900">
                    {formatCurrency(totalPricePerItem * item.quantity)}
                  </div>
                </div>
              </div>
            </MotionSection>
          );
        })}
      </ul>

      <div className="mt-10 border-t pt-4 text-end space-y-2">
        <p className="text-sm text-gray-700">
          Delivery Fee:
          <strong className="text-black ms-2">
            {formatCurrency(order.amount - order.amount / 1.14)}
          </strong>
        </p>
        <p className="text-sm text-gray-700">
          Subtotal:
          <strong className="text-black ms-2">
            {formatCurrency(order.amount / 1.14)}
          </strong>
        </p>
        <p className="font-medium text-lg text-neutral-900">
          Total:
          <strong className="text-black ms-2">
            {formatCurrency(order.amount)}
          </strong>
        </p>
      </div>
    </div>
  );
};

export default OrderItems;
