import { useState } from "react";
import { Link } from "react-router-dom";
import { GraduationCap, Mail, ArrowLeft, Send } from "lucide-react";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-border bg-surface p-7 sm:p-10">
        <Link to="/login" className="mb-10 flex items-center gap-3">
          <div className="rounded-xl bg-brand p-2.5">
            <GraduationCap size={24} />
          </div>
          <span className="text-xl font-bold">LearnHub</span>
        </Link>

        <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/15 text-violet-400">
          <Mail size={26} />
        </div>

        <h1 className="text-2xl font-bold">Forgot your password?</h1>

        <p className="mt-3 text-sm leading-6 text-muted">
          Enter your registered email address to request a password
          reset. We'll connect this to the backend later.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Email address
              </label>

              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
            </div>

            <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3.5 text-sm font-semibold transition hover:bg-brand-dark">
              Send reset request <Send size={17} />
            </button>
          </form>
        ) : (
          <div className="mt-8 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-300">
            Reset request recorded for this frontend demo. Actual email
            delivery will require backend integration.
          </div>
        )}

        <Link
          to="/login"
          className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-muted transition hover:text-white"
        >
          <ArrowLeft size={17} /> Back to login
        </Link>
      </div>
    </div>
  );
};

export default ForgotPassword;
