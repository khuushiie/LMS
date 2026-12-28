
import {
  BookOpen,
  Trophy,
  Clock3,
  Target,
  ArrowUpRight,
  ArrowRight,
  Play,
  Flame,
  CalendarDays,
  Sparkles,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import ProgressBar from "../../components/common/ProgressBar";
import { weeklyActivity } from "../../features/courses/courseData";

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);

  // Get courses from Redux
  const courses = useSelector((state) => state.courses.items || []);

  // Show only published courses to students
  const publishedCourses = courses.filter(
    (course) => course.isPublished !== false
  );

  const progressByCourse = useSelector(
    (state) => state.progress.byCourse || {}
  );

  const firstName = user?.name?.split(" ")[0] || "Student";

  // Calculate progress for every published course
  const allCourseProgress = publishedCourses.map((course) => {
    const completedLessonIds =
      progressByCourse[String(course.id)] || [];

    const totalLessons = (course.modules || []).reduce(
      (total, module) =>
        total + (module.lessons?.length || 0),
      0
    );

    const completedLessons = completedLessonIds.length;

    const progress = totalLessons
      ? Math.min(
          100,
          Math.round((completedLessons / totalLessons) * 100)
        )
      : 0;

    return {
      ...course,
      totalLessons,
      completedLessons,
      progress,
    };
  });

  // Dashboard statistics
  const totalCourses = publishedCourses.length;

  const completedCourses = allCourseProgress.filter(
    (course) =>
      course.totalLessons > 0 &&
      course.completedLessons >= course.totalLessons
  ).length;

  const totalLessons = allCourseProgress.reduce(
    (total, course) => total + course.totalLessons,
    0
  );

  const totalCompletedLessons = allCourseProgress.reduce(
    (total, course) =>
      total + Math.min(course.completedLessons, course.totalLessons),
    0
  );

  const overallProgress = totalLessons
    ? Math.round((totalCompletedLessons / totalLessons) * 100)
    : 0;

  // Mock data until backend/time tracking is implemented
  const learningHours = 42.5;

  const stats = [
    {
      title: "Enrolled Courses",
      value: totalCourses,
      change: "Your available courses",
      icon: BookOpen,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      title: "Completed Courses",
      value: completedCourses,
      change: "Great progress!",
      icon: Trophy,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      title: "Learning Hours",
      value: learningHours,
      change: "Demo data",
      icon: Clock3,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Overall Progress",
      value: `${overallProgress}%`,
      change: `${totalCompletedLessons}/${totalLessons} lessons completed`,
      icon: Target,
      color: "text-violet-400",
      bg: "bg-violet-500/10",
    },
  ];

  const dashboardCourses = allCourseProgress.slice(0, 2);

  return (
    <div className="space-y-7">
      {/* Welcome section */}
      <section className="relative overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-r from-[#25164b] via-[#211a43] to-[#151b35] p-6 sm:p-8">
        <div className="absolute -right-10 -top-24 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-xs font-medium text-violet-300">
              <Sparkles size={14} />
              YOUR LEARNING JOURNEY
            </div>

            <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
              Welcome back, {firstName}! 👋
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300">
              Every lesson brings you one step closer to your goals. Keep
              learning and make today count!
            </p>

            <Link
              to="/courses"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 transition hover:bg-violet-600"
            >
              Continue learning
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="hidden h-36 w-36 shrink-0 items-center justify-center rounded-full border border-violet-300/20 bg-violet-400/10 md:flex">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-violet-400/10">
              <GraduationIcon />
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Your Overview</h2>
            <p className="mt-1 text-xs text-muted">
              Track your learning performance
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-border bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-500/40"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted">{stat.title}</span>

                  <div className={`rounded-xl p-3 ${stat.bg} ${stat.color}`}>
                    <Icon size={20} />
                  </div>
                </div>

                <h3 className="mt-5 text-3xl font-bold tracking-tight">
                  {stat.value}
                </h3>

                <p className={`mt-2 text-xs ${stat.color}`}>
                  {stat.change}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Courses and activity */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        {/* Continue learning */}
        <div className="space-y-4 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Continue Learning</h2>
              <p className="mt-1 text-xs text-muted">
                Pick up where you left off
              </p>
            </div>

            <Link
              to="/courses"
              className="flex items-center gap-1 text-xs font-semibold text-violet-400 hover:text-violet-300"
            >
              View all <ArrowUpRight size={15} />
            </Link>
          </div>

          {dashboardCourses.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {dashboardCourses.map((course) => (
                <div
                  key={course.id}
                  className="group overflow-hidden rounded-2xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:border-violet-500/40"
                >
                  <div className="relative h-40 overflow-hidden">
                    {course.image ? (
                      <img
                        src={course.image}
                        alt={course.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-violet-500/10">
                        <BookOpen size={40} className="text-violet-400" />
                      </div>
                    )}

                    <span className="absolute left-3 top-3 rounded-lg border border-white/10 bg-black/60 px-3 py-1.5 text-[10px] font-medium text-white backdrop-blur-md">
                      {course.category}
                    </span>
                  </div>

                  <div className="space-y-4 p-4">
                    <div>
                      <h3 className="line-clamp-1 text-sm font-semibold">
                        {course.title}
                      </h3>

                      <p className="mt-2 text-xs text-muted">
                        By {course.instructor}
                      </p>
                    </div>

                    <div>
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="text-muted">Your progress</span>

                        <span className="font-semibold text-violet-400">
                          {course.progress}%
                        </span>
                      </div>

                      <ProgressBar progress={course.progress} />
                    </div>

                    <div className="flex items-center justify-between border-t border-border pt-3">
                      <span className="text-xs text-muted">
                        {course.completedLessons}/{course.totalLessons} lessons
                      </span>

                      <Link
                        to={`/courses/${course.id}`}
                        className="flex items-center gap-2 rounded-lg bg-violet-500/10 px-3 py-2 text-xs font-semibold text-violet-300 transition hover:bg-violet-500 hover:text-white"
                      >
                        <Play size={13} />
                        {course.progress === 100
                          ? "Review"
                          : course.progress > 0
                            ? "Continue"
                            : "Start learning"}
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
              <BookOpen size={32} className="mx-auto text-violet-400" />
              <h3 className="mt-4 font-semibold">No courses available yet</h3>
              <p className="mt-2 text-sm text-muted">
                Published courses will appear here.
              </p>
              <Link
                to="/explore"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-violet-400 hover:text-violet-300"
              >
                Explore courses <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>

        {/* Weekly activity */}
        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold">Weekly Activity</h2>
              <p className="mt-1 text-xs text-muted">Your learning hours</p>
            </div>

            <div className="rounded-xl bg-violet-500/10 p-2.5 text-violet-400">
              <CalendarDays size={19} />
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-3xl font-bold">22.5h</h3>
            <p className="mt-1 text-xs text-emerald-400">
              +14% compared to last week
            </p>
          </div>

          <div className="mt-6 h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={weeklyActivity}
                margin={{ top: 5, right: 0, left: -25, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="#252c40"
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="day"
                  tick={{ fill: "#929bb1", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  cursor={{ fill: "#ffffff08" }}
                  contentStyle={{
                    background: "#191f33",
                    border: "1px solid #343b50",
                    borderRadius: "10px",
                    color: "#fff",
                  }}
                  formatter={(value) => [`${value} hours`, "Learning"]}
                />

                <Bar
                  dataKey="hours"
                  fill="#8b5cf6"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={25}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Learning goals */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Weekly goal */}
        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Weekly Learning Goal</h2>
              <p className="mt-1 text-xs text-muted">
                Stay consistent with your learning
              </p>
            </div>

            <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-400">
              <Target size={21} />
            </div>
          </div>

          <div className="mt-6 flex items-end justify-between">
            <div>
              <span className="text-3xl font-bold">22.5</span>
              <span className="ml-2 text-sm text-muted">/ 30 hours</span>
            </div>

            <span className="text-sm font-semibold text-emerald-400">
              75%
            </span>
          </div>

          <div className="mt-4">
            <ProgressBar progress={75} color="bg-emerald-400" height="h-2.5" />
          </div>

          <p className="mt-4 text-xs text-muted">
            Just 7.5 more hours to reach your weekly goal!
          </p>
        </div>

        {/* Learning streak */}
        <div className="relative overflow-hidden rounded-2xl border border-amber-500/20 bg-gradient-to-br from-[#30220f] to-[#191525] p-5">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-400/10 blur-3xl" />

          <div className="relative flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-400">
              <Flame size={29} />
            </div>

            <div>
              <p className="text-sm font-semibold text-amber-200">
                Keep your learning streak!
              </p>
              <p className="mt-1 text-xs text-amber-200/60">
                Consistency is the key to success.
              </p>
            </div>
          </div>

          <div className="relative mt-7 flex items-end gap-2">
            <span className="text-4xl font-bold text-white">7</span>
            <span className="mb-1 text-sm text-amber-200/70">
              days in a row
            </span>
          </div>

          <p className="relative mt-3 text-xs text-amber-200/60">
            You're building a great learning habit. Keep going!
          </p>
        </div>
      </section>
    </div>
  );
};

const GraduationIcon = () => (
  <BookOpen size={55} strokeWidth={1.3} className="text-violet-300" />
);

export default Dashboard;

