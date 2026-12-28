
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  Bell,
  Menu,
  Search,
  ChevronDown,
  UserRound,
  Settings,
  LogOut,
} from "lucide-react";

import { logout } from "../../features/auth/authSlice";

const Navbar = ({ onMenuClick }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const pageTitles = {
    "/dashboard": "Dashboard",
    "/courses": "My Courses",
    "/explore": "Explore Courses",
    "/leaderboard": "Leaderboard",
    "/profile": "My Profile",
    "/settings": "Settings",
  };

  const title =
    pageTitles[location.pathname] ||
    (location.pathname.startsWith("/courses/")
      ? "Course Details"
      : "LearnHub");

  const initials = (user?.name || "Student")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    dispatch(logout());
    setDropdownOpen(false);
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-400 hover:bg-surface-light lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div>
          <h2 className="text-lg font-semibold text-white">
            {title}
          </h2>

          <p className="hidden text-xs text-muted sm:block">
            Welcome back! Continue your learning journey.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <button className="hidden rounded-xl border border-border bg-surface px-3 py-2 text-muted transition hover:border-brand md:flex md:items-center md:gap-2">
          <Search size={17} />
          <span className="text-xs">Search courses...</span>
          <span className="ml-4 rounded bg-surface-light px-2 py-1 text-[10px]">
            Ctrl K
          </span>
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl border border-border p-2.5 text-slate-400 transition hover:text-white"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-violet-400" />
        </button>

        {/* User dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            aria-expanded={dropdownOpen}
            aria-label="Open account menu"
            className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-surface-light"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-bold text-white">
              {initials}
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-xs font-semibold text-white">
                {user?.name || "Student"}
              </p>

              <p className="text-[10px] capitalize text-muted">
                {user?.role || "Learner"} account
              </p>
            </div>

            <ChevronDown
              size={15}
              className={`hidden text-muted transition-transform sm:block ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-full z-50 mt-3 w-60 overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/30">
              <div className="border-b border-border px-4 py-4">
                <p className="truncate text-sm font-semibold text-white">
                  {user?.name || "Student"}
                </p>

                <p className="mt-1 truncate text-xs text-muted">
                  {user?.email}
                </p>
              </div>

              <div className="p-2">
                <Link
                  to="/profile"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-300 transition hover:bg-surface-light hover:text-white"
                >
                  <UserRound size={17} />
                  My Profile
                </Link>

                <Link
                  to="/settings"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-300 transition hover:bg-surface-light hover:text-white"
                >
                  <Settings size={17} />
                  Settings
                </Link>
              </div>

              <div className="border-t border-border p-2">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-red-400 transition hover:bg-red-500/10"
                >
                  <LogOut size={17} />
                  Log out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;

