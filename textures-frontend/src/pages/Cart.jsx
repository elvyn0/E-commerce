import React, { useContext, useMemo } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import assets from "../assets/assets";
import CartTotal from "../components/CartTotal";
import OptimizedImage from "../components/OptimizedImage";

function Cart() {
  const { products, currency, cartItems, updateQuantity, navigate } =
    useContext(ShopContext);

  const cartData = useMemo(() => {
    if (products.length === 0) return [];
    const tempData = [];
    for (const itemId in cartItems) {
      for (const size in cartItems[itemId]) {
        if (cartItems[itemId][size] > 0) {
          tempData.push({
            _id: itemId,
            size,
            quantity: cartItems[itemId][size],
          });
        }
      }
    }
    return tempData;
  }, [cartItems, products]);

  const totalUnits = useMemo(
    () => cartData.reduce((sum, item) => sum + item.quantity, 0),
    [cartData]
  );

  return (
    <div className="border-t border-gray-200 pt-10 pb-16">
      <div className="flex items-baseline justify-between mb-6">
        <div className="text-2xl sm:text-3xl [&>div]:mb-1">
          <Title text1={"YOUR"} text2={"CART"} />
        </div>
        {totalUnits > 0 && (
          <p className="text-xs sm:text-sm text-gray-500">
            {totalUnits} {totalUnits === 1 ? "item" : "items"}
          </p>
        )}
      </div>

      {cartData.length === 0 ? (
        <div className="my-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-[#faf9f7] py-16 px-6 text-center">
          <p className="text-lg font-medium text-gray-900">Your cart is empty</p>
          <p className="mt-1.5 text-sm text-gray-500 max-w-sm">
            Looks like you haven&apos;t added anything yet. Explore our latest arrivals to find your fit.
          </p>
          <Link
            to="/collection"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-black px-6 py-3 text-xs font-medium tracking-widest text-white uppercase hover:bg-gray-800 transition-colors"
          >
            <span>Continue Shopping</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 lg:gap-12 items-start">
          {/* Cart Items List */}
          <div className="flex flex-col gap-4">
            {cartData.map((item) => {
              const productData = products.find(
                (product) => product._id === item._id
              );
              if (!productData) return null;

              return (
                <div
                  key={`${item._id}-${item.size}`}
                  className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-gray-300 transition-colors"
                >
                  <div className="flex items-start gap-4 sm:gap-5 min-w-0">
                    <Link to={`/product/${item._id}`} className="shrink-0">
                      <OptimizedImage
                        src={productData.image?.[0]}
                        alt={productData.name}
                        width={200}
                        srcSetWidths={[160, 300]}
                        containerClassName="w-20 sm:w-24 aspect-[3/4] rounded-lg"
                        className="w-full h-full object-cover object-top"
                      />
                    </Link>

                    <div className="min-w-0">
                      <Link
                        to={`/product/${item._id}`}
                        className="text-sm sm:text-base font-medium text-gray-900 hover:underline underline-offset-4 line-clamp-2"
                      >
                        {productData.name}
                      </Link>
                      <div className="flex flex-wrap items-center gap-3 mt-2 text-sm">
                        <p className="font-medium text-gray-800">
                          {currency}
                          {productData.price}
                        </p>
                        <span className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                          Size: {item.size}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                    {/* Quantity Stepper */}
                    <div className="inline-flex items-center rounded-md border border-gray-300 bg-white">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          updateQuantity(
                            item._id,
                            item.size,
                            Math.max(0, item.quantity - 1)
                          )
                        }
                        className="px-2.5 py-1.5 text-sm text-gray-600 hover:text-black hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        −
                      </button>
                      <input
                        aria-label={`Quantity for ${productData.name}`}
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) => {
                          const next = Number(e.target.value);
                          if (Number.isFinite(next) && next >= 1) {
                            updateQuantity(item._id, item.size, next);
                          }
                        }}
                        className="w-10 text-center text-sm font-medium text-gray-900 outline-none bg-transparent [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          updateQuantity(item._id, item.size, item.quantity + 1)
                        }
                        className="px-2.5 py-1.5 text-sm text-gray-600 hover:text-black hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <p className="text-sm font-semibold text-gray-900 min-w-16 text-right">
                      {currency}
                      {productData.price * item.quantity}
                    </p>

                    <button
                      type="button"
                      aria-label={`Remove ${productData.name}`}
                      onClick={() => updateQuantity(item._id, item.size, 0)}
                      className="p-2 rounded-md hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <img className="w-4" src={assets.bin_icon} alt="" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky Order Summary */}
          <aside className="rounded-2xl border border-gray-200 bg-[#faf9f7] p-6 lg:sticky lg:top-24">
            <CartTotal />
            <button
              type="button"
              onClick={() => navigate("/placeorder")}
              className="w-full mt-6 rounded-md bg-black text-white text-xs font-medium tracking-widest uppercase py-3.5 hover:bg-gray-800 transition-colors cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}

export default Cart;
