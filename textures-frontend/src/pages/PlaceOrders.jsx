import React, { useContext, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import PaymentMethod from "../components/PaymentMethod";
import OptimizedImage from "../components/OptimizedImage";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const inputClassName =
  "w-full rounded-md border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-black focus:outline-none transition-colors";

const labelClassName = "block text-xs font-medium text-gray-600 mb-1.5";

function FormField({ label, id, ...inputProps }) {
  return (
    <div>
      <label htmlFor={id} className={labelClassName}>
        {label}
      </label>
      <input id={id} className={inputClassName} {...inputProps} />
    </div>
  );
}

function PlaceOrders() {
  const [method, setMethod] = useState("cod");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    navigate,
    backendUrl,
    token,
    cartItems,
    setCartItems,
    getCartAmount,
    delivery_fee,
    products,
    currency,
  } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const cartSummaryItems = useMemo(() => {
    const items = [];
    for (const productId in cartItems) {
      const product = products.find((p) => p._id === productId);
      if (!product) continue;
      for (const size in cartItems[productId]) {
        const quantity = cartItems[productId][size];
        if (quantity > 0) {
          items.push({ product, size, quantity });
        }
      }
    }
    return items;
  }, [cartItems, products]);

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setFormData((data) => ({ ...data, [name]: value }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (!token) {
      toast.info("Please sign in to place your order.");
      navigate("/login");
      return;
    }

    if (cartSummaryItems.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    try {
      setIsSubmitting(true);
      const orderItems = cartSummaryItems.map(({ product, size, quantity }) => ({
        ...structuredClone(product),
        size,
        quantity,
      }));

      const orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee,
      };

      switch (method) {
        case "cod": {
          const response = await axios.post(
            backendUrl + "/api/order/place",
            orderData,
            { headers: { token } }
          );

          if (response.data.success) {
            setCartItems({});
            toast.success("Order placed successfully!");
            navigate("/orders");
          } else {
            toast.error(response.data.message);
          }
          break;
        }
        case "stripe": {
          const responseStripe = await axios.post(
            backendUrl + "/api/order/stripe",
            orderData,
            { headers: { token } }
          );
          if (responseStripe.data.success) {
            const { session_url } = responseStripe.data;
            window.location.replace(session_url);
          } else {
            toast.error(responseStripe.data.message);
          }
          break;
        }
        default:
          break;
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="border-t border-gray-200 pt-8 pb-16 min-h-[80vh]">
      {!token && (
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 px-5 py-3.5 text-sm text-amber-900">
          <span>Sign in to complete your order and track delivery updates.</span>
          <Link
            to="/login"
            className="font-medium underline underline-offset-4 hover:text-black w-fit"
          >
            Sign in →
          </Link>
        </div>
      )}

      {cartSummaryItems.length === 0 ? (
        <div className="my-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-[#faf9f7] py-16 px-6 text-center">
          <p className="text-lg font-medium text-gray-900">
            No items in your cart to checkout
          </p>
          <p className="mt-1.5 text-sm text-gray-500">
            Add products to your cart before entering delivery details.
          </p>
          <Link
            to="/collection"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-black px-6 py-3 text-xs font-medium tracking-widest text-white uppercase hover:bg-gray-800 transition-colors"
          >
            <span>Browse Collection</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      ) : (
        <form
          onSubmit={onSubmitHandler}
          className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8 lg:gap-12 items-start"
        >
          {/* Left Side: Delivery Information */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
            <div className="text-xl sm:text-2xl mb-6 [&>div]:mb-1">
              <Title text1={"DELIVERY"} text2={"INFORMATION"} />
              <p className="text-xs sm:text-sm text-gray-500">
                Enter your shipping address for fast, tracked delivery.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  id="firstName"
                  label="First name"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={onChangeHandler}
                  required
                />
                <FormField
                  id="lastName"
                  label="Last name"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={onChangeHandler}
                  required
                />
              </div>

              <FormField
                id="email"
                label="Email address"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={onChangeHandler}
                required
              />

              <FormField
                id="street"
                label="Street address"
                name="street"
                type="text"
                autoComplete="street-address"
                placeholder="123 Main Street, Apt 4B"
                value={formData.street}
                onChange={onChangeHandler}
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  id="city"
                  label="City"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  placeholder="Seattle"
                  value={formData.city}
                  onChange={onChangeHandler}
                  required
                />
                <FormField
                  id="state"
                  label="State / Province"
                  name="state"
                  type="text"
                  autoComplete="address-level1"
                  placeholder="Washington"
                  value={formData.state}
                  onChange={onChangeHandler}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  id="zipcode"
                  label="Zip / Postal code"
                  name="zipcode"
                  type="text"
                  autoComplete="postal-code"
                  placeholder="98101"
                  value={formData.zipcode}
                  onChange={onChangeHandler}
                  required
                />
                <FormField
                  id="country"
                  label="Country"
                  name="country"
                  type="text"
                  autoComplete="country-name"
                  placeholder="United States"
                  value={formData.country}
                  onChange={onChangeHandler}
                  required
                />
              </div>

              <FormField
                id="phone"
                label="Phone number"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+1 (415) 555-0132"
                value={formData.phone}
                onChange={onChangeHandler}
                required
              />
            </div>
          </section>

          {/* Right Side: Order Summary & Payment */}
          <aside className="rounded-2xl border border-gray-200 bg-[#faf9f7] p-6 sm:p-7 lg:sticky lg:top-24">
            {/* Compact Item Review */}
            <div className="mb-6 pb-5 border-b border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold tracking-wider text-gray-800 uppercase">
                  Order Items ({cartSummaryItems.length})
                </span>
                <Link
                  to="/cart"
                  className="text-xs text-gray-500 underline underline-offset-4 hover:text-black"
                >
                  Edit cart
                </Link>
              </div>
              <div className="flex flex-col gap-3 max-h-56 overflow-y-auto pr-1">
                {cartSummaryItems.map(({ product, size, quantity }) => (
                  <div
                    key={`${product._id}-${size}`}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <OptimizedImage
                        src={product.image?.[0]}
                        alt={product.name}
                        width={160}
                        srcSetWidths={[120, 200]}
                        containerClassName="w-11 aspect-[3/4] rounded-md shrink-0"
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="min-w-0">
                        <p className="font-medium text-gray-800 truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          Size {size} × {quantity}
                        </p>
                      </div>
                    </div>
                    <p className="font-medium text-gray-900 shrink-0">
                      {currency}
                      {product.price * quantity}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <CartTotal />
            <PaymentMethod
              method={method}
              setMethod={setMethod}
              isSubmitting={isSubmitting}
            />
          </aside>
        </form>
      )}
    </div>
  );
}

export default PlaceOrders;
