import { useCartStore } from "@/store/cartSlice";
import { cartItem } from "@/types/product";

type UpdateItemQuantityProps = {
  cartItem: cartItem;
};

const UpdateItemQuantity = ({ cartItem }: UpdateItemQuantityProps) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const removeCartItem = useCartStore((state) => state.removeCartItem);
  const btnStyle = `bg-red-500 w-6 h-6 text-white rounded-full md:text-xl ring ring-red-500 ring-offset-2 
    flex items-center justify-center disabled:cursor-not-allowed disabled:opacity-50`;

  return (
    <div className="flex items-center justify-center  gap-3 md:gap-5 ">
      <button className={btnStyle} onClick={() => removeCartItem(cartItem?.id)}>
        -
      </button>
      <span className="text-sm font-medium">{cartItem?.quantity}</span>
      <button className={btnStyle} onClick={() => addToCart(cartItem)}>
        +
      </button>
    </div>
  );
};

export default UpdateItemQuantity;
