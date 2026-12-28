import { useMemo } from "react";
import { useSelector } from "react-redux";
import {
  BookOpen,
  Users,
  CheckCircle2,
  TrendingUp,
  BarChart3,
  GraduationCap,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import { getRegisteredStudents } from "../../data/students";

const COLORS = ["#8B5CF6", "#64748B"];

const Analytics = () => {
  const courses = useSelector((state) => state.courses.items || []);
  const progressByUser = useSelector(
    (state) => state.progress.byUser || {}
  );

  const students = useMemo(() => getRegisteredStudents(), []);

  const analytics = useMemo(() => {
    let activeLearners = 0;
    let totalCompletedLessons = 0;
    let totalProgress = 0;
    let progressRecords = 0;

    const courseStats = courses.map((course) => {
      const allLessons =
        course.modules?.flatMap((module) => module.lessons || []) || [];

      let learnersWithProgress = 0;
      let completedLessons = 0;
      let completionTotal = 0;

      students.forEach((student) => {
        const completedIds =
          progressByUser[student.id]?.[course.id] || [];

        const validCompletedIds = completedIds.filter((id) =>
          allLessons.some((lesson) => lesson.id === id)
        );

        if (validCompletedIds.length > 0) {
          learnersWithProgress += 1;
          completedLessons += validCompletedIds.length;

          const percentage = allLessons.length
            ? (validCompletedIds.length / allLessons.length) * 100
            : 0;

          completionTotal += percentage;
          totalProgress += percentage;
          progressRecords += 1;
        }
      });

      totalCompletedLessons += completedLessons;

      return {
        id: course.id,
        name:
          course.title.length > 22
            ? `${course.title.slice(0, 22)}...`
            : course.title,
        fullName: course.title,
        learners: learnersWithProgress,
        completedLessons,
        averageProgress: learnersWithProgress
          ? Math.round(completionTotal / learnersWithProgress)
          : 0,
      };
    });

    students.forEach((student) => {
      const userProgress = progressByUser[student.id] || {};

      const hasProgress = Object.values(userProgress).some(
        (lessonIds) => Array.isArray(lessonIds) && lessonIds.length > 0
      );

      if (hasProgress) activeLearners += 1;
    });

    const notStarted = Math.max(students.length - activeLearners, 0);

    return {
      activeLearners,
      notStarted,
      totalCompletedLessons,
      averageProgress: progressRecords
        ? Math.round(totalProgress / progressRecords)
        : 0,
      courseStats,
    };
  }, [courses, students, progressByUser]);

  const learnerDistribution = [
    { name: "Active learners", value: analytics.activeLearners },
    { name: "Not started", value: analytics.notStarted },
  ];

  const statCards = [
    {
      label: "Total Students",
      value: students.length,
      icon: Users,
      description: "Registered student accounts",
    },
    {
      label: "Active Learners",
      value: analytics.activeLearners,
      icon: GraduationCap,
      description: "Students who completed a lesson",
    },
    {
      label: "Lessons Completed",
      value: analytics.totalCompletedLessons,
      icon: CheckCircle2,
      description: "Across all student accounts",
    },
    {
      label: "Average Progress",
      value: `${analytics.averageProgress}%`,
      icon: TrendingUp,
      description: "Across courses with recorded progress",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-brand">
          <BarChart3 size={16} />
          <span>Performance Overview</span>
        </div>

        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          Analytics
        </h1>

        <p className="mt-2 text-sm text-muted">
          Understand student activity and course performance across LearnHub.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-surface p-5 transition hover:border-brand/40"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <Icon size={21} />
                </div>
                <span className="text-xs text-muted">All time</span>
              </div>

              <h2 className="mt-5 text-3xl font-bold text-white">
                {stat.value}
              </h2>

              <p className="mt-1 text-sm font-medium text-gray-300">
                {stat.label}
              </p>

              <p className="mt-2 text-xs text-muted">{stat.description}</p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Course performance */}
        <div className="rounded-2xl border border-border bg-surface p-5 xl:col-span-2 sm:p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-white">
              Course Performance
            </h2>
            <p className="mt-1 text-sm text-muted">
              Completed lessons recorded for each course.
            </p>
          </div>

          {analytics.courseStats.length > 0 ? (
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={analytics.courseStats}
                  margin={{ top: 10, right: 10, left: -20, bottom: 35 }}
                >
                  <CartesianGrid
                    stroke="#334155"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    angle={-20}
                    textAnchor="end"
                    interval={0}
                    tick={{ fill: "#94A3B8", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: "#94A3B8", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(139, 92, 246, 0.08)" }}
                    contentStyle={{
                      background: "#17172A",
                      border: "1px solid #33334D",
                      borderRadius: "12px",
                      color: "#fff",
                    }}
                    labelStyle={{ color: "#fff" }}
                  />
                  <Bar
                    dataKey="completedLessons"
                    name="Completed lessons"
                    fill="#8B5CF6"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={48}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex h-[300px] items-center justify-center text-sm text-muted">
              No course data available yet.
            </div>
          )}
        </div>

        {/* Learner distribution */}
        <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Learner Activity
            </h2>
            <p className="mt-1 text-sm text-muted">
              Students based on recorded lesson progress.
            </p>
          </div>

          {students.length > 0 ? (
            <>
              <div className="relative mt-4 h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={learnerDistribution}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={62}
                      outerRadius={88}
                      paddingAngle={4}
                      stroke="none"
                    >
                      {learnerDistribution.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={COLORS[index]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: "#17172A",
                        border: "1px solid #33334D",
                        borderRadius: "12px",
                        color: "#fff",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-white">
                    {students.length}
                  </span>
                  <span className="text-xs text-muted">Students</span>
                </div>
              </div>

              <div className="mt-3 space-y-4">
                {learnerDistribution.map((item, index) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: COLORS[index] }}
                      />
                      <span className="text-sm text-gray-300">
                        {item.name}
                      </span>
                    </div>

                    <span className="text-sm font-semibold text-white">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex h-[280px] items-center justify-center text-sm text-muted">
              No registered students yet.
            </div>
          )}
        </div>
      </div>

      {/* Course breakdown */}
      <div className="overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="border-b border-border p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <BookOpen size={20} />
            </div>

            <div>
              <h2 className="font-semibold text-white">
                Course Engagement
              </h2>
              <p className="mt-1 text-sm text-muted">
                A breakdown of recorded learner progress by course.
              </p>
            </div>
          </div>
        </div>

        {analytics.courseStats.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead className="bg-background/60 text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-6 py-4 font-medium">Course</th>
                  <th className="px-6 py-4 font-medium">Learners</th>
                  <th className="px-6 py-4 font-medium">
                    Lessons Completed
                  </th>
                  <th className="px-6 py-4 font-medium">
                    Average Progress
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {analytics.courseStats.map((course) => (
                  <tr key={course.id} className="transition hover:bg-white/[0.02]">
                    <td className="px-6 py-4">
                      <p className="font-medium text-white">
                        {course.fullName}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-300">
                      {course.learners}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-300">
                      {course.completedLessons}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-background">
                          <div
                            className="h-full rounded-full bg-brand"
                            style={{
                              width: `${course.averageProgress}%`,
                            }}
                          />
                        </div>

                        <span className="text-sm font-medium text-white">
                          {course.averageProgress}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="p-6 text-sm text-muted">
            No courses available yet.
          </p>
        )}
      </div>
    </div>
  );
};

export default Analytics;