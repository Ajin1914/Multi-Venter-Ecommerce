export default function Forgetpassword() {
  return (
    <div className="flex justify-center items-center min-h-screen px-4 bg-black md:bg-gray-50">

      <div className="flex flex-col md:flex-row rounded-xl shadow-lg overflow-hidden w-full max-w-5xl">

        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col items-center justify-center text-center text-white p-10 md:w-1/2 animate-oklch-glow">

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome Back!
          </h1>

          <p className="text-lg md:text-xl opacity-90">
            Secure your account with a quick password reset.
          </p>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center bg-white w-full md:w-1/2 p-8 sm:p-10">

          <div className="w-full max-w-md">

            {/* TITLE */}
            <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
              Forgot Password
            </h1>

            {/* DESCRIPTION */}
            <h2 className="text-base md:text-lg text-center text-gray-600 mb-8 leading-relaxed">
              Enter your email address and we’ll send you an OTP to reset your password.
            </h2>

            <form className="space-y-5">

              {/* EMAIL */}
              <div>
                <label className="text-base text-gray-700 font-medium">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full mt-2 px-5 py-3 text-lg border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold text-base rounded-lg transition mx-auto block"
              >
                Send OTP
              </button>

              {/* BACK LINK */}
              <p className="text-base text-center text-gray-500 mt-4 cursor-pointer hover:text-green-500">
                ← Back to Login
              </p>

            </form>

          </div>
        </div>

      </div>
    </div>
  );
}