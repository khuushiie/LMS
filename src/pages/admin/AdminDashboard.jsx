import { useMemo } from "react";
import { useSelector } from "react-redux";
import {
    Users,
    BookOpen,
    Activity,
    CheckCircle2,
    ArrowUpRight,
    GraduationCap,
    Clock3,
    Trophy,
    TrendingUp,
    UserRound,
    ChevronRight,
} from "lucide-react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from "recharts";

import { getRegisteredStudents } from "../../data/students";

const COLORS = ["#8B5CF6", "#06B6D4", "#F59E0B", "#10B981", "#EC4899", "#6366F1"];

const StatCard = ({ title, value, description, icon: Icon, color }) => {
    return (
        <div className="group rounded-2xl border border-border bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl hover:shadow-brand/5">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-muted">{title}</p>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
                        {value}
                    </h2>
                    <p className="mt-2 text-xs text-muted">{description}</p>
                </div>

                <div className={`rounded-xl p-3 ${color}`}>
                    <Icon size={22} />
                </div>
            </div>
        </div>
    );
};

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;

    return (
        <div className="rounded-xl border border-border bg-[#171729] px-4 py-3 shadow-xl">
            <p className="mb-1 text-xs text-muted">{label}</p>
            <p className="text-sm font-semibold text-white">
                {payload[0].value} lessons completed
            </p>
        </div>
    );
};

const AdminDashboard = () => {
    const progressByUser = useSelector(
        (state) => state.progress.byUser || {}
    );

    const courses = useSelector(
        (state) => state.courses.items || []
    );

    const students = useMemo(() => getRegisteredStudents(), []);

    const dashboardData = useMemo(() => {
        let totalCompletedLessons = 0;
        let activeStudents = 0;
        let completedCourses = 0;

        const coursePerformance = courses.map((course) => {
            const courseId = String(course.id);
            const totalLessons = (course.modules || []).reduce(
                (total, module) => total + (module.lessons?.length || 0),
                0
            );

            let completedLessons = 0;
            let enrolledStudents = 0;

            Object.values(progressByUser).forEach((studentProgress) => {
                const completed = studentProgress?.[courseId] || [];

                if (completed.length > 0) {
                    enrolledStudents += 1;
                    completedLessons += completed.length;
                }
            });

            totalCompletedLessons += completedLessons;

            const completionRate =
                totalLessons > 0 && enrolledStudents > 0
                    ? Math.min(
                        100,
                        Math.round(
                            (completedLessons / (totalLessons * enrolledStudents)) * 100
                        )
                    )
                    : 0;

            if (completionRate === 100 && enrolledStudents > 0) {
                completedCourses += 1;
            }

            return {
                id: course.id,
                title: course.title,
                instructor: course.instructor,
                totalLessons,
                completedLessons,
                enrolledStudents,
                completionRate,
            };
        });

        Object.values(progressByUser).forEach((studentProgress) => {
            const hasProgress = Object.values(studentProgress || {}).some(
                (lessons) => Array.isArray(lessons) && lessons.length > 0
            );

            if (hasProgress) activeStudents += 1;
        });

        const totalLessons = courses.reduce(
            (total, course) =>
                total +
                (course.modules || []).reduce(
                    (sum, module) => sum + (module.lessons?.length || 0),
                    0
                ),
            0
        );

        return {
            totalStudents: students.length,
            totalCourses: courses.length,
            activeStudents,
            totalCompletedLessons,
            completedCourses,
            coursePerformance,
            totalLessons,
        };
    }, [students, progressByUser, courses]);

    const topCourses = [...dashboardData.coursePerformance]
        .sort((a, b) => b.enrolledStudents - a.enrolledStudents)
        .slice(0, 4);

    const courseDistribution = dashboardData.coursePerformance
        .filter((course) => course.enrolledStudents > 0)
        .map((course) => ({
            name: course.title,
            value: course.enrolledStudents,
        }));

    const formattedStudents = students.slice(0, 5);

    return (
        <div className="space-y-8">
            {/* Page heading */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="mb-2 text-sm font-medium text-brand">
                        OVERVIEW
                    </p>
                    <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        Dashboard
                    </h1>
                    <p className="mt-2 text-sm text-muted">
                        Welcome back! Here's what's happening with LearnHub.
                    </p>
                </div>

                <div className="flex items-center gap-2 self-start rounded-xl border border-border bg-surface px-4 py-2.5">
                    <Activity size={17} className="text-brand" />
                    <span className="text-sm font-medium text-white">
                        Platform Overview
                    </span>
                </div>
            </section>

            {/* Statistics */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Total Students"
                    value={dashboardData.totalStudents}
                    description="Registered student accounts"
                    icon={Users}
                    color="bg-violet-500/10 text-violet-400"
                />

                <StatCard
                    title="Total Courses"
                    value={dashboardData.totalCourses}
                    description="Available learning courses"
                    icon={BookOpen}
                    color="bg-cyan-500/10 text-cyan-400"
                />

                <StatCard
                    title="Active Learners"
                    value={dashboardData.activeStudents}
                    description="Students who started learning"
                    icon={Activity}
                    color="bg-emerald-500/10 text-emerald-400"
                />

                <StatCard
                    title="Lessons Completed"
                    value={dashboardData.totalCompletedLessons}
                    description="Across all student accounts"
                    icon={CheckCircle2}
                    color="bg-amber-500/10 text-amber-400"
                />
            </section>

            {/* Main charts */}
            <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                {/* Course performance */}
                <div className="rounded-2xl border border-border bg-surface p-5 xl:col-span-2 sm:p-6">
                    <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-lg font-semibold text-white">
                                Course Performance
                            </h2>
                            <p className="mt-1 text-sm text-muted">
                                Completed lessons across courses
                            </p>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-muted">
                            <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                            Completed lessons
                        </div>
                    </div>

                    {dashboardData.coursePerformance.length > 0 ? (
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={dashboardData.coursePerformance}
                                    margin={{ top: 10, right: 5, left: -20, bottom: 5 }}
                                >
                                    <CartesianGrid
                                        stroke="#29293D"
                                        strokeDasharray="4 4"
                                        vertical={false}
                                    />

                                    <XAxis
                                        dataKey="title"
                                        tick={{ fill: "#9292A8", fontSize: 10 }}
                                        axisLine={false}
                                        tickLine={false}
                                        interval={0}
                                        tickFormatter={(value) =>
                                            value.length > 13
                                                ? `${value.substring(0, 13)}...`
                                                : value
                                        }
                                    />

                                    <YAxis
                                        allowDecimals={false}
                                        tick={{ fill: "#9292A8", fontSize: 11 }}
                                        axisLine={false}
                                        tickLine={false}
                                    />

                                    <Tooltip content={<CustomTooltip />} />

                                    <Bar
                                        dataKey="completedLessons"
                                        fill="#8B5CF6"
                                        radius={[6, 6, 0, 0]}
                                        barSize={35}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <div className="flex h-[300px] items-center justify-center text-sm text-muted">
                            No course data available.
                        </div>
                    )}
                </div>

                {/* Course enrollment distribution */}
                <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
                    <div>
                        <h2 className="text-lg font-semibold text-white">
                            Course Engagement
                        </h2>
                        <p className="mt-1 text-sm text-muted">
                            Students with recorded progress
                        </p>
                    </div>

                    {courseDistribution.length > 0 ? (
                        <>
                            <div className="relative mt-5 h-[220px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={courseDistribution}
                                            dataKey="value"
                                            nameKey="name"
                                            innerRadius={65}
                                            outerRadius={90}
                                            paddingAngle={4}
                                            stroke="none"
                                        >
                                            {courseDistribution.map((entry, index) => (
                                                <Cell
                                                    key={entry.name}
                                                    fill={COLORS[index % COLORS.length]}
                                                />
                                            ))}
                                        </Pie>

                                        <Tooltip
                                            contentStyle={{
                                                background: "#171729",
                                                border: "1px solid #29293D",
                                                borderRadius: "12px",
                                                color: "#fff",
                                            }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>

                                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-3xl font-bold text-white">
                                        {dashboardData.activeStudents}
                                    </span>
                                    <span className="text-xs text-muted">Active learners</span>
                                </div>
                            </div>

                            <div className="mt-4 space-y-3">
                                {courseDistribution.slice(0, 4).map((course, index) => (
                                    <div
                                        key={course.name}
                                        className="flex items-center justify-between gap-3"
                                    >
                                        <div className="flex min-w-0 items-center gap-2">
                                            <span
                                                className="h-2.5 w-2.5 shrink-0 rounded-full"
                                                style={{
                                                    backgroundColor: COLORS[index % COLORS.length],
                                                }}
                                            />
                                            <span className="truncate text-xs text-muted">
                                                {course.name}
                                            </span>
                                        </div>

                                        <span className="text-sm font-semibold text-white">
                                            {course.value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="flex h-[280px] items-center justify-center text-center text-sm text-muted">
                            No student progress recorded yet.
                        </div>
                    )}
                </div>
            </section>

            {/* Lower dashboard */}
            <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                {/* Popular courses */}
                <div className="rounded-2xl border border-border bg-surface p-5 xl:col-span-2 sm:p-6">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-semibold text-white">
                                Course Overview
                            </h2>
                            <p className="mt-1 text-sm text-muted">
                                Student learning progress by course
                            </p>
                        </div>

                        <BookOpen size={20} className="text-brand" />
                    </div>

                    <div className="space-y-5">
                        {dashboardData.coursePerformance.map((course) => (
                            <div key={course.id}>
                                <div className="mb-2 flex items-center justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-medium text-white">
                                            {course.title}
                                        </p>
                                        <p className="mt-1 text-xs text-muted">
                                            {course.enrolledStudents} active learners
                                        </p>
                                    </div>

                                    <span className="shrink-0 text-sm font-semibold text-brand">
                                        {course.completionRate}%
                                    </span>
                                </div>

                                <div className="h-2 overflow-hidden rounded-full bg-background">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-brand to-violet-400 transition-all duration-500"
                                        style={{ width: `${course.completionRate}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Student overview */}
                <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-semibold text-white">
                                Registered Students
                            </h2>
                            <p className="mt-1 text-sm text-muted">
                                Student accounts on LearnHub
                            </p>
                        </div>

                        <Users size={20} className="text-brand" />
                    </div>

                    {formattedStudents.length > 0 ? (
                        <div className="space-y-5">
                            {formattedStudents.map((student, index) => (
                                <div
                                    key={student.id}
                                    className="flex items-center gap-3"
                                >
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/15 text-sm font-bold text-brand">
                                        {student.name?.charAt(0)?.toUpperCase() || "S"}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-medium text-white">
                                            {student.name || "Student"}
                                        </p>
                                        <p className="truncate text-xs text-muted">
                                            {student.email}
                                        </p>
                                    </div>

                                    <span className="text-xs text-muted">
                                        #{index + 1}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex min-h-[200px] flex-col items-center justify-center text-center">
                            <UserRound size={30} className="mb-3 text-muted" />
                            <p className="text-sm font-medium text-white">
                                No students registered yet
                            </p>
                            <p className="mt-1 text-xs text-muted">
                                Student accounts will appear here.
                            </p>
                        </div>
                    )}

                    {students.length > 5 && (
                        <button
                            onClick={() => window.location.assign("/admin/students")}
                            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-border py-3 text-sm font-medium text-muted transition hover:border-brand/40 hover:text-white"
                        >
                            View all students
                            <ChevronRight size={16} />
                        </button>
                    )}
                </div>
            </section>

            {/* Quick summary */}
            <section className="relative overflow-hidden rounded-2xl border border-brand/20 bg-gradient-to-br from-[#241B42] via-[#19172E] to-surface p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brand/10 blur-3xl" />

                <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
                    <div>
                        <div className="mb-3 flex items-center gap-2">
                            <Trophy size={18} className="text-amber-400" />
                            <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                                Platform Highlights
                            </span>
                        </div>

                        <h2 className="text-xl font-bold text-white sm:text-2xl">
                            Your learning platform at a glance
                        </h2>

                        <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400">
                            Keep track of student activity, course performance and learning
                            progress from one place.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:min-w-[280px]">
                        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                            <p className="text-xs text-gray-400">Lessons available</p>
                            <p className="mt-2 text-2xl font-bold text-white">
                                {dashboardData.totalLessons}
                            </p>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                            <p className="text-xs text-gray-400">Completed courses</p>
                            <p className="mt-2 text-2xl font-bold text-white">
                                {dashboardData.completedCourses}
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AdminDashboard;
