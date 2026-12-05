import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { toast } from "react-toastify";

const inputClassName =
  "w-full rounded-md border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-black focus:outline-none transition-colors";

function Login() {
  const [currentState, setCurrentState] = useState("Login");
  const { token, navigate, setToken, backendUrl } = useContext(ShopContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isSignUp = currentState === "Sign Up";

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      if (isSignUp) {
        const response = await axios.post(backendUrl + "/api/user/register", {
          name,
          email,
          password,
        });
        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
          toast.success("Account created! Welcome to Textures.");
        } else {
          toast.error(response.data.message);
        }
      } else {
        const response = await axios.post(backendUrl + "/api/user/login", {
          email,
          password,
        });
        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
          toast.success("Signed in successfully.");
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token, navigate]);

  return (
    <div className="border-t border-gray-200 py-12 sm:py-16 min-h-[72vh] flex items-center justify-center">
      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-7 sm:p-9 shadow-sm text-gray-800"
      >
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2.5">
            <h1 className="prata-regular text-3xl text-gray-900">
              {currentState}
            </h1>
            <span className="h-[1.5px] w-8 bg-gray-800" />
          </div>
          <p className="mt-2 text-xs sm:text-sm text-gray-500">
            {isSignUp
              ? "Create your account for faster checkout and order tracking."
              : "Welcome back. Sign in to view your orders and bag."}
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="grid grid-cols-2 rounded-lg bg-[#faf9f7] border border-gray-200 p-1 mb-6 text-xs font-medium">
          <button
            type="button"
            onClick={() => setCurrentState("Login")}
            className={`rounded-md py-2 tracking-wider uppercase transition-all cursor-pointer ${
              !isSignUp
                ? "bg-white text-black shadow-sm"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setCurrentState("Sign Up")}
            className={`rounded-md py-2 tracking-wider uppercase transition-all cursor-pointer ${
              isSignUp
                ? "bg-white text-black shadow-sm"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            Sign Up
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {isSignUp && (
            <div>
              <label
                htmlFor="auth-name"
                className="block text-xs font-medium text-gray-600 mb-1.5"
              >
                Full name
              </label>
              <input
                id="auth-name"
                onChange={(e) => setName(e.target.value)}
                value={name}
                type="text"
                autoComplete="name"
                className={inputClassName}
                placeholder="Jane Doe"
                required
              />
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="block text-xs font-medium text-gray-600 mb-1.5"
            >
              Email address
            </label>
            <input
              id="auth-email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email"
              autoComplete="email"
              className={inputClassName}
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="auth-password"
                className="block text-xs font-medium text-gray-600"
              >
                Password
              </label>
              {!isSignUp && (
                <button
                  type="button"
                  onClick={() =>
                    toast.info(
                      "Need a password reset? Contact admin@texture.com."
                    )
                  }
                  className="text-xs text-gray-500 hover:text-black underline underline-offset-4 cursor-pointer"
                >
                  Forgot password?
                </button>
              )}
            </div>

            <div className="relative">
              <input
                id="auth-password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type={showPassword ? "text" : "password"}
                autoComplete={isSignUp ? "new-password" : "current-password"}
                minLength={isSignUp ? 8 : undefined}
                className={`${inputClassName} pr-14`}
                placeholder={isSignUp ? "Minimum 8 characters" : "Enter password"}
                required
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-500 hover:text-black cursor-pointer"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {isSignUp && (
              <p className="mt-1 text-[11px] text-gray-400">
                Must be at least 8 characters long.
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-6 rounded-md bg-black text-white py-3.5 text-xs font-medium tracking-widest uppercase hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          {isSubmitting
            ? isSignUp
              ? "Creating Account..."
              : "Signing In..."
            : isSignUp
            ? "Sign Up"
            : "Sign In"}
        </button>

        <p className="mt-5 text-center text-xs text-gray-500">
          {isSignUp ? "Already have an account?" : "New to Textures?"}{" "}
          <button
            type="button"
            onClick={() => setCurrentState(isSignUp ? "Login" : "Sign Up")}
            className="font-medium text-gray-900 underline underline-offset-4 hover:text-black cursor-pointer"
          >
            {isSignUp ? "Sign in" : "Create an account"}
          </button>
        </p>
      </form>
    </div>
  );
}

export default Login;
