import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  UserRound,
  Bell,
  ShieldCheck,
  Save,
  Settings,
  CheckCircle2,
} from "lucide-react";

import { updateProfile } from "../../features/auth/authSlice";

const PREFERENCES_KEY = "learnhub_admin_preferences";

const defaultPreferences = {
  courseUpdates: true,
  studentActivity: true,
  platformAnnouncements: false,
};

const getPreferences = () => {
  try {
    const saved = localStorage.getItem(PREFERENCES_KEY);
    return saved
      ? { ...defaultPreferences, ...JSON.parse(saved) }
      : defaultPreferences;
  } catch {
    return defaultPreferences;
  }
};

const AdminSettings = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const [name, setName] = useState(user?.name || "");
  const [preferences, setPreferences] = useState(getPreferences);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");
  const [preferencesMessage, setPreferencesMessage] = useState("");

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setProfileMessage("");

    if (!name.trim()) {
      setProfileMessage("Name cannot be empty.");
      return;
    }

    try {
      setProfileLoading(true);
      await dispatch(updateProfile({ name: name.trim() })).unwrap();
      setProfileMessage("Profile updated successfully.");
    } catch (error) {
      setProfileMessage(
        typeof error === "string" ? error : "Unable to update profile."
      );
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePreferenceChange = (key) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    setPreferencesMessage("");
  };

  const handlePreferencesSave = () => {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
    setPreferencesMessage("Preferences saved successfully.");
  };

  const preferenceItems = [
    {
      key: "courseUpdates",
      title: "Course updates",
      description: "Receive updates when courses are added or changed.",
    },
    {
      key: "studentActivity",
      title: "Student activity",
      description: "Keep track of student learning activity.",
    },
    {
      key: "platformAnnouncements",
      title: "Platform announcements",
      description: "Receive announcements about LearnHub.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Header */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-brand">
          <Settings size={16} />
          <span>Administration</span>
        </div>

        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          Admin Settings
        </h1>

        <p className="mt-2 text-sm text-muted">
          Manage your administrator profile and dashboard preferences.
        </p>
      </div>

      {/* Profile settings */}
      <section className="overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="flex items-center gap-3 border-b border-border p-5 sm:p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
            <UserRound size={21} />
          </div>

          <div>
            <h2 className="font-semibold text-white">Profile Information</h2>
            <p className="mt-1 text-sm text-muted">
              Update your administrator details.
            </p>
          </div>
        </div>

        <form onSubmit={handleProfileSave} className="space-y-5 p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-white outline-none transition placeholder:text-muted focus:border-brand"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Email Address
              </label>
              <input
                type="email"
                value={user?.email || ""}
                disabled
                className="w-full cursor-not-allowed rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-muted"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Account Role
              </label>
              <input
                type="text"
                value={user?.role || "admin"}
                disabled
                className="w-full cursor-not-allowed rounded-xl border border-border bg-background/60 px-4 py-3 text-sm capitalize text-muted"
              />
            </div>
          </div>

          {profileMessage && (
            <p className="text-sm text-muted">{profileMessage}</p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={profileLoading}
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={16} />
              {profileLoading ? "Saving..." : "Save Profile"}
            </button>
          </div>
        </form>
      </section>

      {/* Preferences */}
      <section className="overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="flex items-center gap-3 border-b border-border p-5 sm:p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
            <Bell size={21} />
          </div>

          <div>
            <h2 className="font-semibold text-white">
              Dashboard Preferences
            </h2>
            <p className="mt-1 text-sm text-muted">
              Choose which activity preferences you want enabled.
            </p>
          </div>
        </div>

        <div className="divide-y divide-border px-5 sm:px-6">
          {preferenceItems.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-5 py-5"
            >
              <div>
                <h3 className="text-sm font-medium text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-5 text-muted">
                  {item.description}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={preferences[item.key]}
                onClick={() => handlePreferenceChange(item.key)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  preferences[item.key] ? "bg-brand" : "bg-gray-600"
                }`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                    preferences[item.key] ? "left-6" : "left-1"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-border p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          {preferencesMessage ? (
            <p className="flex items-center gap-2 text-sm text-green-400">
              <CheckCircle2 size={16} />
              {preferencesMessage}
            </p>
          ) : (
            <p className="text-xs text-muted">
              Preferences are stored locally in this browser.
            </p>
          )}

          <button
            type="button"
            onClick={handlePreferencesSave}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            <Save size={16} />
            Save Preferences
          </button>
        </div>
      </section>

      {/* Security information */}
      <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
            <ShieldCheck size={21} />
          </div>

          <div>
            <h2 className="font-semibold text-white">Account Security</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Your administrator account is currently using the project's
              frontend demo authentication. Password management and secure
              authentication will be connected when the backend is implemented.
            </p>
            <p className="mt-3 text-xs text-muted">
              For now, avoid using real or sensitive passwords with demo accounts.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminSettings;
