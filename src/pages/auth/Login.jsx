import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Eye,
  EyeOff,
  GraduationCap,
  ArrowRight,
  Mail,
  Lock,
  BookOpen,
  Sparkles,
} from "lucide-react";

import { loginUser } from "../../features/auth/authSlice";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const user = await dispatch(loginUser(formData)).unwrap();

      navigate(
        user.role === "admin" ? "/admin/dashboard" : "/dashboard"
      );
    } catch {
      // Error is displayed from Redux state.
    }
  };

  return (
    <div className="min-h-screen bg-background p-3 sm:p-5 lg:p-8">
      <div className="mx-auto grid min-h-[calc(100vh-24px)] max-w-[1400px] overflow-hidden rounded-3xl border border-border bg-surface lg:grid-cols-2">

        {/* Left branding section */}
        <section className="relative hidden flex-col justify-between overflow-hidden bg-[#17142e] p-10 lg:flex xl:p-14">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet-600/20 blur-[100px]" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-indigo-600/20 blur-[100px]" />

          <Link to="/" className="relative z-10 flex items-center gap-3">
            <div className="rounded-xl bg-brand p-2.5">
              <GraduationCap size={26} />
            </div>
            <span className="text-xl font-bold">LearnHub</span>
          </Link>

          <div className="relative z-10 max-w-lg">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-xs font-medium text-violet-300">
              <Sparkles size={15} />
              Your learning journey starts here
            </div>

            <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
              Learn new skills.
              <span className="block text-violet-400">
                Build your future.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-7 text-slate-400">
              Discover courses, track your progress and achieve
              your learning goals with LearnHub.
            </p>

            <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-500/20 p-3 text-violet-300">
                  <BookOpen size={22} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Keep growing every day</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Learn at your own pace, anywhere.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-xs text-slate-500">
            © 2026 LearnHub. All rights reserved.
          </p>
        </section>

        {/* Login form */}
        <section className="flex items-center justify-center px-5 py-12 sm:px-12 lg:px-14">
          <div className="w-full max-w-md">
            <div className="mb-10 lg:hidden">
              <Link to="/" className="flex items-center gap-3">
                <div className="rounded-xl bg-brand p-2.5">
                  <GraduationCap size={24} />
                </div>
                <span className="text-xl font-bold">LearnHub</span>
              </Link>
            </div>

            <div className="mb-8">
              <p className="mb-3 text-sm font-medium text-violet-400">
                WELCOME BACK
              </p>

              <h2 className="text-3xl font-bold tracking-tight">
                Sign in to your account
              </h2>

              <p className="mt-3 text-sm leading-6 text-muted">
                Enter your details to continue your learning journey.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">
                  Email address
                </label>

                <div className="relative">
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-border bg-background py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-slate-300">
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-xs font-medium text-violet-400 hover:text-violet-300"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />

                  <input
                    required
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-border bg-background py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-white"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign in"}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-muted">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-semibold text-violet-400 hover:text-violet-300"
              >
                Create account
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Login;
