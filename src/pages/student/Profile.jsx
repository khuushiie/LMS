import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  CalendarDays,
  Edit3,
  Save,
  X,
  Camera,
  CheckCircle2,
  GraduationCap,
  Loader2,
  FileText,
} from "lucide-react";

import { updateProfile } from "../../features/auth/authSlice";

const Profile = () => {
  const dispatch = useDispatch();

  const { user, loading } = useSelector((state) => state.auth);

  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    bio: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        phone: user.phone || "",
        bio: user.bio || "",
      });
    }
  }, [user]);

  if (!user) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center">
        <User size={35} className="mx-auto text-muted" />
        <p className="mt-3 text-sm text-muted">
          Please log in to view your profile.
        </p>
      </div>
    );
  }

  const initials = (user.name || "Student")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEdit = () => {
    setFormData({
      name: user.name || "",
      phone: user.phone || "",
      bio: user.bio || "",
    });

    setSuccessMessage("");
    setIsEditing(true);
  };

  const handleCancel = () => {
    setFormData({
      name: user.name || "",
      phone: user.phone || "",
      bio: user.bio || "",
    });

    setIsEditing(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      return;
    }

    try {
      await dispatch(
        updateProfile({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          bio: formData.bio.trim(),
        })
      ).unwrap();

      setIsEditing(false);
      setSuccessMessage("Your profile has been updated successfully!");

      setTimeout(() => {
        setSuccessMessage("");
      }, 3500);
    } catch (error) {
      console.error("Profile update failed:", error);
    }
  };

  const accountDetails = [
    {
      label: "Email Address",
      value: user.email,
      icon: Mail,
    },
    {
      label: "Account Role",
      value: user.role,
      icon: ShieldCheck,
    },
    {
      label: "Phone Number",
      value: user.phone || "Not added yet",
      icon: Phone,
    },
  ];

  const memberSince = user.id === "admin-1"
    ? "Administrator"
    : "LearnHub Member";

  return (
    <div className="mx-auto max-w-6xl space-y-7">

      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-muted">
            Manage your personal information and account details.
          </p>
        </div>

        {!isEditing && (
          <button
            onClick={handleEdit}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            <Edit3 size={16} />
            Edit Profile
          </button>
        )}
      </div>

      {/* Success message */}
      {successMessage && (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
          <CheckCircle2 size={18} />
          {successMessage}
        </div>
      )}

      {/* Profile hero */}
      <section className="relative overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="h-36 bg-gradient-to-r from-violet-700 via-purple-600 to-indigo-700 sm:h-44">
          <div className="absolute right-8 top-5 opacity-10">
            <GraduationCap size={130} />
          </div>
        </div>

        <div className="relative flex flex-col gap-5 px-6 pb-6 sm:flex-row sm:items-end sm:px-8">
          <div className="-mt-12 flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-4 border-surface bg-gradient-to-br from-violet-500 to-indigo-600 text-3xl font-bold text-white shadow-xl sm:-mt-14 sm:h-28 sm:w-28">
            {initials}
          </div>

          <div className="min-w-0 flex-1 sm:pb-1">
            <h2 className="text-xl font-bold">
              {user.name}
            </h2>

            <p className="mt-1 break-all text-sm text-muted">
              {user.email}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-xs font-medium capitalize text-violet-400">
                <GraduationCap size={13} />
                {user.role}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                <CheckCircle2 size={13} />
                Active Account
              </span>
            </div>
          </div>

          <div className="hidden items-center gap-2 pb-2 text-xs text-muted sm:flex">
            <CalendarDays size={15} />
            {memberSince}
          </div>
        </div>
      </section>

      {/* Profile content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        {/* Personal information */}
        <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6 lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold">
                Personal Information
              </h2>

              <p className="mt-1 text-xs text-muted">
                Your personal details and information
              </p>
            </div>

            <div className="rounded-xl bg-violet-500/10 p-3 text-violet-400">
              <User size={20} />
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              {/* Full name */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                  />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={!isEditing || loading}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-muted/60 focus:border-violet-500 disabled:cursor-not-allowed disabled:opacity-70"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                  />

                  <input
                    type="email"
                    value={user.email || ""}
                    disabled
                    className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-4 text-sm text-muted outline-none opacity-70"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                  />

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={!isEditing || loading}
                    placeholder="Enter your phone number"
                    className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-muted/60 focus:border-violet-500 disabled:cursor-not-allowed disabled:opacity-70"
                  />
                </div>
              </div>

              {/* Role */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Account Role
                </label>

                <div className="relative">
                  <ShieldCheck
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                  />

                  <input
                    type="text"
                    value={user.role || "student"}
                    disabled
                    className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-4 text-sm capitalize text-muted outline-none opacity-70"
                  />
                </div>
              </div>

              {/* Bio */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium">
                  About Me
                </label>

                <div className="relative">
                  <FileText
                    size={17}
                    className="absolute left-3 top-4 text-muted"
                  />

                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    disabled={!isEditing || loading}
                    rows={4}
                    maxLength={300}
                    placeholder="Tell us a little about yourself..."
                    className="w-full resize-none rounded-xl border border-border bg-background py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-muted/60 focus:border-violet-500 disabled:cursor-not-allowed disabled:opacity-70"
                  />
                </div>

                <p className="mt-1 text-right text-xs text-muted">
                  {formData.bio.length}/300 characters
                </p>
              </div>
            </div>

            {/* Edit actions */}
            {isEditing && (
              <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-border pt-5">
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={loading}
                  className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium transition hover:bg-background disabled:opacity-50"
                >
                  <X size={16} />
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading || !formData.name.trim()}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={16} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            )}
          </form>
        </section>

        {/* Account information */}
        <div className="space-y-5">

          <section className="rounded-2xl border border-border bg-surface p-5">
            <h2 className="font-semibold">
              Account Information
            </h2>

            <p className="mt-1 text-xs text-muted">
              Your account details
            </p>

            <div className="mt-5 space-y-5">
              {accountDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3"
                  >
                    <div className="rounded-xl bg-violet-500/10 p-2.5 text-violet-400">
                      <Icon size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-muted">
                        {item.label}
                      </p>

                      <p className="mt-1 break-all text-sm font-medium capitalize">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Account status */}
          <section className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-400">
                <ShieldCheck size={22} />
              </div>

              <div>
                <h3 className="text-sm font-semibold">
                  Account Secure
                </h3>

                <p className="mt-1 text-xs text-muted">
                  Your account is active.
                </p>
              </div>
            </div>

            <div className="mt-4 border-t border-emerald-500/10 pt-4">
              <p className="text-xs leading-5 text-muted">
                Keep your profile information up to date to get the best learning experience on LearnHub.
              </p>
            </div>
          </section>

          {/* Learning platform */}
          <section className="rounded-2xl border border-border bg-gradient-to-br from-violet-600/15 to-indigo-600/5 p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-violet-500/10 p-3 text-violet-400">
                <GraduationCap size={22} />
              </div>

              <div>
                <h3 className="text-sm font-semibold">
                  LearnHub
                </h3>

                <p className="mt-1 text-xs text-muted">
                  Learn. Grow. Succeed.
                </p>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Profile;
