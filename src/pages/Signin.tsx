import { useNavigate } from "react-router-dom";
export default function SignIn() {
  let navigate= useNavigate()
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 p-4">
      <form className="w-full max-w-md space-y-5 rounded-2xl bg-gray-900 p-8 shadow-xl">

        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">
            Welcome Back
          </h1>
          <p className="mt-2 text-gray-400">
            Sign in to your account
          </p>
        </div>

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          required
          className="w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-white outline-none focus:border-blue-500"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          required
          className="w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-white outline-none focus:border-blue-500"
        />

        <div className="flex justify-end">
          <a
            href="/forgot-password"
            className="text-sm text-blue-400 hover:underline"
          >
            Forgot Password?
          </a>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Sign In
        </button>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-700" />
          <span className="text-sm text-gray-500">OR</span>
          <div className="h-px flex-1 bg-gray-700" />
        </div>

        <button
          type="button"
          className="w-full rounded-lg bg-blue-900 p-3 font-bold text-blue-300 transition hover:bg-blue-800"
        >
          Continue with Google
        </button>

        <p className="text-center text-sm text-gray-400">
          Don't have an account?{" "}
          <a
            href="/"
            className="text-blue-400 hover:underline"
            
          >
            Sign Up
          </a>
        </p>

      </form>
    </div>
  );
}
