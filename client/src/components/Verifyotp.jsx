export default function Verifyotp() {
  return (
    <div className="flex justify-center items-center min-h-screen px-4 bg-black md:bg-gray-50">

      <div className="flex flex-col md:flex-row rounded-xl shadow-lg overflow-hidden w-full max-w-5xl">

        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col items-center justify-center text-center text-white p-10 md:w-1/2 animate-oklch-glow">

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome Back!
          </h1>

          <p className="text-lg md:text-xl opacity-90">
            OTP Verification
          </p>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center bg-white w-full md:w-1/2 p-8 sm:p-10">

          <div className="w-full max-w-md">

            {/* TITLE */}
            <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
              Verify OTP
            </h1>

            {/* DESCRIPTION */}
            <h2 className="text-base md:text-lg text-center text-gray-600 mb-8 leading-relaxed">
             We have sent a one-time password (OTP) to your email. Please enter it below to verify your account.
            </h2>

            <form className="space-y-5">

              {/* EMAIL */}
              <div>
                <label className="text-base text-gray-700 font-medium">
                  Enter OTP
                </label>
                <input
                  type="email"
                  placeholder="000000"
                  className="w-full mt-2 px-5 py-3 text-lg border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold text-base rounded-lg transition mx-auto block"
              >
                Verify OTP
              </button>
                
                <p className="text-base text-center text-blue-600  mt-4 cursor-pointer hover:text-green-500">
                Change Email
              </p>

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