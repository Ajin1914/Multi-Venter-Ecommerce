export default function Login() {
  return (
    <div className="flex justify-center items-center min-h-screen px-4 bg-black md:bg-gray-50 ">

      <div className="flex flex-col md:flex-row rounded-xl shadow-lg overflow-hidden w-full max-w-5xl">

        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col items-center justify-center text-center text-white p-8 md:w-1/2 animate-oklch-glow">
          <h1 className="text-2xl md:text-3xl font-bold mb-4">
            Welcome Back!
          </h1>

          <h3 className="text-sm md:text-lg">
            Login to get the live fish delivered to your doorstep.
          </h3>
        </div>

        {/* RIGHT SIDE (LOGIN FORM) */}
        <div className="flex items-center justify-center bg-white w-full md:w-1/2 p-6 sm:p-8">

          <div className="w-full max-w-sm">

            <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
              Login
            </h2>

            <form className="space-y-4">

              {/* Email */}
              <div>
                <label className="text-sm text-gray-600">Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>

              {/* Password */}
              <div>
                <label className="text-sm text-gray-600">Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>

              {/* Forgot password */}
              <div className="text-right">
                <span className="text-sm text-green-600 hover:underline cursor-pointer">
                  Forgot password?
                </span>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-2 rounded-lg transition"
              >
                Login
              </button>

              {/* Footer */}
              <p className="text-sm text-center text-gray-500 mt-3">
                Don’t have an account?{" "}
                <span className="text-green-500 cursor-pointer hover:underline">
                  Create account
                </span>
              </p>

            </form>

          </div>
        </div>

      </div>
    </div>
  );
}