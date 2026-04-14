export default function Register() {
  return (
    <div className="flex justify-center items-center min-h-screen px-4 bg-black md:bg-gray-50">

      <div className="flex flex-col md:flex-row rounded-xl shadow-lg overflow-hidden w-full max-w-5xl">

        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col items-center justify-center text-center text-white p-8 md:w-1/2 animate-oklch-glow">

          <h1 className="text-2xl md:text-3xl font-bold mb-4">
            Welcome Back!
          </h1>

          <h3 className="text-sm md:text-lg">
            Your trusted marketplace for quality products from verified sellers, designed for a smooth and secure shopping experience.
          </h3>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center bg-white w-full md:w-1/2 p-6 sm:p-8">

          <div className="w-full max-w-sm">

            <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
              Register
            </h2>

            <form className="space-y-4">

              {/* Full Name */}
              <div>
                <label className="text-sm text-gray-600">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>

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
                  placeholder="••••••••••"
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="text-sm text-gray-600">Confirm Password</label>
                <input
                  type="password"
                  placeholder="Confirm your password"
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>

              {/* Register As */}
              <div>
                <label className="text-sm text-gray-600">Register as</label>
                <select className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400">
                  <option>User</option>
                  <option>Seller</option>
                </select>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-2 rounded-lg transition"
              >
                Register
              </button>

              {/* Footer */}
              <p className="text-sm text-center text-gray-500 mt-3">
                Already have an account?{" "}
                <span className="text-green-500 cursor-pointer hover:underline">
                  Log in
                </span>
              </p>

            </form>

          </div>
        </div>

      </div>
    </div>
  );
}