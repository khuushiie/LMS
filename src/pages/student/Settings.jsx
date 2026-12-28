
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import {
  Settings as SettingsIcon,
  UserRound,
  Mail,
  ShieldCheck,
  ChevronRight,
  Bell,
} from "lucide-react";

const Settings = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Settings
        </h1>

        <p className="mt-2 text-sm text-muted">
          Manage your account and personal preferences.
        </p>
      </div>

      {/* Settings overview */}
      <div className="rounded-2xl border border-border bg-surface p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
            <SettingsIcon size={27} />
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              Account Settings
            </h2>

            <p className="mt-1 text-sm text-muted">
              Manage your LearnHub account.
            </p>
          </div>
        </div>
      </div>

      {/* Settings options */}
      <div className="space-y-4">
        <h2 className="text-base font-semibold">
          Account
        </h2>

        {/* Profile settings */}
        <Link
          to="/profile"
          className="group flex items-center justify-between rounded-2xl border border-border bg-surface p-5 transition hover:border-violet-500/40"
        >
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-violet-500/10 p-3 text-violet-400">
              <UserRound size={21} />
            </div>

            <div>
              <h3 className="text-sm font-semibold">
                Personal Information
              </h3>

              <p className="mt-1 text-xs text-muted">
                Update your name, phone number and bio.
              </p>
            </div>
          </div>

          <ChevronRight
            size={19}
            className="text-muted transition group-hover:translate-x-1 group-hover:text-violet-400"
          />
        </Link>

        {/* Email */}
        <div className="flex items-center justify-between rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
              <Mail size={21} />
            </div>

            <div className="min-w-0">
              <h3 className="text-sm font-semibold">
                Email Address
              </h3>

              <p className="mt-1 break-all text-xs text-muted">
                {user?.email || "No email available"}
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            Verified
          </span>
        </div>

        {/* Security */}
        <div className="flex items-center justify-between rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-400">
              <ShieldCheck size={21} />
            </div>

            <div>
              <h3 className="text-sm font-semibold">
                Account Security
              </h3>

              <p className="mt-1 text-xs text-muted">
                Your account role: {user?.role || "student"}
              </p>
            </div>
          </div>
        </div>

        {/* Notifications placeholder */}
        <div className="flex items-center justify-between rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-amber-500/10 p-3 text-amber-400">
              <Bell size={21} />
            </div>

            <div>
              <h3 className="text-sm font-semibold">
                Notifications
              </h3>

              <p className="mt-1 text-xs text-muted">
                Notification preferences will be available later.
              </p>
            </div>
          </div>

          <span className="rounded-full bg-surface-light px-3 py-1 text-xs text-muted">
            Coming soon
          </span>
        </div>
      </div>
    </div>
  );
};

export default Settings;
