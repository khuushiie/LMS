import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Eye,
  EyeOff,
  GraduationCap,
  UserRound,
  Mail,
  Lock,
  ArrowRight,
} from "lucide-react";

import { signupUser } from "../../features/auth/authSlice";

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [validationError, setValidationError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setValidationError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password.length < 8) {
      setValidationError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setValidationError("Passwords do not match.");
      return;
    }

    try {
      const { confirmPassword, ...userData } = formData;

      await dispatch(signupUser(userData)).unwrap();
      navigate("/dashboard");
    } catch {
      // Display Redux error below.
    }
  };

  return (
    <div className="min-h-screen bg-background p-3 sm:p-5 lg:p-8">
      <div className="mx-auto grid min-h-[calc(100vh-24px)] max-w-[1400px] overflow-hidden rounded-3xl border border-border bg-surface lg:grid-cols-2">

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
            <p className="mb-5 text-sm font-semibold tracking-widest text-violet-300">
              START SOMETHING GREAT
            </p>

            <h1 className="text-5xl font-bold leading-tight">
              Invest in yourself.
              <span className="block text-violet-400">
                Start learning today.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-7 text-slate-400">
              Join a community of learners, discover new opportunities
              and make progress towards your goals.
            </p>

            <div className="mt-12 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/20 text-violet-300">
                <UserRound size={24} />
              </div>
              <div>
                <p className="text-sm font-semibold">Your journey, your pace</p>
                <p className="mt-1 text-xs text-slate-400">
                  Learn whenever and wherever you want.
                </p>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-xs text-slate-500">
            © 2026 LearnHub. All rights reserved.
          </p>
        </section>

        <section className="flex items-center justify-center px-5 py-10 sm:px-12 lg:px-14">
          <div className="w-full max-w-md">
            <div className="mb-8 lg:hidden">
              <Link to="/" className="flex items-center gap-3">
                <div className="rounded-xl bg-brand p-2.5">
                  <GraduationCap size={24} />
                </div>
                <span className="text-xl font-bold">LearnHub</span>
              </Link>
            </div>

            <div className="mb-7">
              <p className="mb-3 text-sm font-medium text-violet-400">
                CREATE YOUR ACCOUNT
              </p>

              <h2 className="text-3xl font-bold tracking-tight">
                Join LearnHub
              </h2>

              <p className="mt-3 text-sm leading-6 text-muted">
                Create your account and start your learning journey.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">
                  Full name
                </label>

                <div className="relative">
                  <UserRound size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-border bg-background py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                  />
                </div>
              </div>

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
                <label className="text-sm font-medium text-slate-300">
                  Password
                </label>

                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    required
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Minimum 8 characters"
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

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">
                  Confirm password
                </label>

                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    required
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter your password"
                    className="w-full rounded-xl border border-border bg-background py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                  />
                </div>
              </div>

              {(validationError || error) && (
                <p className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                  {validationError || error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 transition hover:bg-brand-dark disabled:opacity-60"
              >
                {loading ? "Creating account..." : "Create account"}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-muted">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-violet-400 hover:text-violet-300"
              >
                Sign in
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Signup;
