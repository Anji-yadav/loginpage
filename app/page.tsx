export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 sm:p-8">
        
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-40 h-24 bg-gray-200 rounded-2xl flex items-center justify-center text-gray-700 font-semibold text-lg">
            Your Logo
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-semibold mb-6">Login</h2>

        {/* Input */}
        <div className="mb-4">
          <label className="text-sm text-gray-600">Mobile / Email</label>
          <input
            type="text"
            placeholder="Login with Mobile or Email"
            className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* Remember + Forgot */}
        <div className="flex justify-between items-center mb-6 text-sm">
          <label className="flex items-center gap-2 text-gray-600">
            <input type="checkbox" className="accent-cyan-600" />
            Remember Me
          </label>

          <button className="text-red-500 hover:underline">
            Forgot Password
          </button>
        </div>

        {/* Login Button */}
        <button className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-400 text-white font-medium hover:opacity-90 transition">
          Login
        </button>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="px-3 text-sm text-gray-500">
            Or login With
          </span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Google Button */}
        <button className="w-full flex items-center justify-center gap-3 border border-gray-300 py-3 rounded-xl hover:bg-gray-50 transition">
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-5 h-5"
          />
          Continue with Google
        </button>

        {/* Sign Up */}
        <p className="text-center text-sm text-gray-500 mt-10">
          Don’t have an account?
          <span className="text-cyan-600 ml-1 cursor-pointer hover:underline">
            Sign Up
          </span>
        </p>

      </div>
    </div>
  );
}
