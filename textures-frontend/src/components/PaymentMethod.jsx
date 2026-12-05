import React from "react";
import Title from "./Title";
import assets from "../assets/assets";
import { toast } from "react-toastify";

function PaymentMethod({ method, setMethod, isSubmitting = false }) {
  const handleRazorpayClick = () => {
    toast.warning("Razorpay is disabled in demo");
  };

  const optionBase =
    "flex items-center justify-between gap-3 rounded-xl border p-3.5 transition-all duration-200 cursor-pointer text-left w-full";

  return (
    <div className="mt-8 pt-6 border-t border-gray-200">
      <div className="text-lg [&>div]:mb-3">
        <Title text1={"PAYMENT"} text2={"METHOD"} />
      </div>

      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={() => setMethod("stripe")}
          className={`${optionBase} ${
            method === "stripe"
              ? "border-black bg-white shadow-sm"
              : "border-gray-200 bg-white/70 hover:border-gray-300"
          }`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                method === "stripe" ? "border-black" : "border-gray-300"
              }`}
            >
              {method === "stripe" && (
                <span className="w-2 h-2 rounded-full bg-green-500" />
              )}
            </span>
            <img className="h-5" src={assets.stripe_logo} alt="Stripe" />
          </div>
          <span className="text-xs text-gray-400">Card</span>
        </button>

        <button
          type="button"
          onClick={handleRazorpayClick}
          className={`${optionBase} border-gray-200 bg-white/50 opacity-75 hover:border-gray-300`}
        >
          <div className="flex items-center gap-3">
            <span className="w-4 h-4 rounded-full border border-gray-300" />
            <img className="h-5" src={assets.razorpay_logo} alt="Razorpay" />
          </div>
          <span className="text-[11px] text-gray-400">Demo disabled</span>
        </button>

        <button
          type="button"
          onClick={() => setMethod("cod")}
          className={`${optionBase} ${
            method === "cod"
              ? "border-black bg-white shadow-sm"
              : "border-gray-200 bg-white/70 hover:border-gray-300"
          }`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                method === "cod" ? "border-black" : "border-gray-300"
              }`}
            >
              {method === "cod" && (
                <span className="w-2 h-2 rounded-full bg-green-500" />
              )}
            </span>
            <span className="text-xs sm:text-sm font-medium tracking-wide text-gray-800">
              CASH ON DELIVERY
            </span>
          </div>
          <span className="text-xs text-gray-400">Pay at door</span>
        </button>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full mt-6 rounded-md bg-black text-white py-3.5 text-xs font-medium tracking-widest uppercase hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
      >
        {isSubmitting ? "Placing Order..." : "Place Order"}
      </button>
    </div>
  );
}

export default PaymentMethod;
