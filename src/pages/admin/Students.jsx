
import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import {
  Users,
  UserCheck,
  UserRound,
  Search,
  BookOpen,
  CheckCircle2,
  Clock3,
  X,
  Mail,
  GraduationCap,
  ArrowUpRight,
  Filter,
} from "lucide-react";

import { getRegisteredStudents } from "../../data/students";
import { selectAllCourses } from "../../features/courses/courseSlice";

const Students = () => {
  const progressByUser = useSelector(
    (state) => state.progress.byUser || {}
  );

  const courses = useSelector(selectAllCourses);

  const [students] = useState(() => getRegisteredStudents());
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const studentData = useMemo(() => {
    return students.map((student) => {
      const progress =
        progressByUser[String(student.id)] || {};

      const enrolledCourses = courses
        .map((course) => {
          const completedLessons =
            progress[String(course.id)] || [];

          const totalLessons = (course.modules || []).reduce(
            (total, module) =>
              total + (module.lessons?.length || 0),
            0
          );

          if (completedLessons.length === 0) return null;

          const validCompletedLessons = (course.modules || [])
            .flatMap((module) => module.lessons || [])
            .filter((lesson) =>
              completedLessons.includes(lesson.id)
            ).length;

          const percentage =
            totalLessons > 0
              ? Math.min(
                  100,
                  Math.round(
                    (validCompletedLessons / totalLessons) * 100
                  )
                )
              : 0;

          return {
            id: course.id,
            title: course.title,
            completedLessons: validCompletedLessons,
            totalLessons,
            percentage,
          };
        })
        .filter(Boolean);

      const totalCompletedLessons = enrolledCourses.reduce(
        (total, course) => total + course.completedLessons,
        0
      );

      const isActive = enrolledCourses.length > 0;

      return {
        ...student,
        enrolledCourses,
        totalCompletedLessons,
        totalEnrolledCourses: enrolledCourses.length,
        isActive,
      };
    });
  }, [students, progressByUser, courses]);

  const activeStudents = studentData.filter(
    (student) => student.isActive
  ).length;

  const inactiveStudents = studentData.length - activeStudents;

  const filteredStudents = studentData.filter((student) => {
    const matchesSearch =
      (student.name || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (student.email || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Active" && student.isActive) ||
      (filter === "Not Started" && !student.isActive);

    return matchesSearch && matchesFilter;
  });

  const getInitials = (name = "Student") => {
    return name
      .split(" ")
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  const getAvatarColor = (index) => {
    const colors = [
      "bg-violet-500/15 text-violet-400",
      "bg-cyan-500/15 text-cyan-400",
      "bg-emerald-500/15 text-emerald-400",
      "bg-amber-500/15 text-amber-400",
      "bg-pink-500/15 text-pink-400",
    ];

    return colors[index % colors.length];
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section>
        <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-brand">
          USER MANAGEMENT
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Students
        </h1>

        <p className="mt-2 text-sm text-muted">
          Manage registered students and monitor their learning progress.
        </p>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">Total Students</p>
            <div className="rounded-xl bg-violet-500/10 p-3 text-violet-400">
              <Users size={21} />
            </div>
          </div>

          <p className="mt-4 text-3xl font-bold text-white">
            {studentData.length}
          </p>

          <p className="mt-1 text-xs text-muted">
            Registered accounts
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">Active Learners</p>
            <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-400">
              <UserCheck size={21} />
            </div>
          </div>

          <p className="mt-4 text-3xl font-bold text-white">
            {activeStudents}
          </p>

          <p className="mt-1 text-xs text-muted">
            Students with learning progress
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">Not Started</p>
            <div className="rounded-xl bg-amber-500/10 p-3 text-amber-400">
              <Clock3 size={21} />
            </div>
          </div>

          <p className="mt-4 text-3xl font-bold text-white">
            {inactiveStudents}
          </p>

          <p className="mt-1 text-xs text-muted">
            Students with no recorded progress
          </p>
        </div>
      </section>

      {/* Student list */}
      <section className="overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="border-b border-border p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-white">
              All Students
            </h2>
            <p className="mt-1 text-sm text-muted">
              View and monitor your registered learners.
            </p>
          </div>

          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or email..."
                className="w-full rounded-xl border border-border bg-background py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-muted focus:border-brand"
              />
            </div>

            <div className="relative md:w-48">
              <Filter
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-border bg-background py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-brand"
              >
                <option value="All">All Students</option>
                <option value="Active">Active Learners</option>
                <option value="Not Started">Not Started</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        {filteredStudents.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead>
                <tr className="border-b border-border bg-background/50">
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted">
                    Student
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted">
                    Courses
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted">
                    Lessons Completed
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted">
                    Status
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-muted">
                    Details
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {filteredStudents.map((student, index) => (
                  <tr
                    key={student.id}
                    className="transition hover:bg-white/[0.025]"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${getAvatarColor(index)}`}
                        >
                          {getInitials(student.name)}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-white">
                            {student.name || "Student"}
                          </p>
                          <p className="mt-1 truncate text-xs text-muted">
                            {student.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <span className="text-sm font-medium text-white">
                        {student.totalEnrolledCourses}
                      </span>
                      <span className="ml-1 text-xs text-muted">
                        courses
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <span className="text-sm font-semibold text-white">
                        {student.totalCompletedLessons}
                      </span>
                      <span className="ml-1 text-xs text-muted">
                        lessons
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      {student.isActive ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                          Not Started
                        </span>
                      )}
                    </td>

                    <td className="px-6 py-5 text-right">
                      <button
                        onClick={() => setSelectedStudent(student)}
                        className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-muted transition hover:border-brand/40 hover:text-white"
                      >
                        View
                        <ArrowUpRight size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-16 text-center">
            <Users size={35} className="mx-auto mb-4 text-muted" />

            <h3 className="font-semibold text-white">
              No students found
            </h3>

            <p className="mt-2 text-sm text-muted">
              Try changing your search or filter.
            </p>
          </div>
        )}

        <div className="border-t border-border px-6 py-4">
          <p className="text-xs text-muted">
            Showing {filteredStudents.length} of {studentData.length} students
          </p>
        </div>
      </section>

      {/* Student details modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-border p-5 sm:p-6">
              <div>
                <h2 className="text-lg font-bold text-white">
                  Student Details
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Account and learning overview
                </p>
              </div>

              <button
                onClick={() => setSelectedStudent(null)}
                className="rounded-lg p-2 text-muted hover:bg-white/5 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6 p-5 sm:p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/15 text-xl font-bold text-brand">
                  {getInitials(selectedStudent.name)}
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-xl font-bold text-white">
                    {selectedStudent.name || "Student"}
                  </h3>

                  <p className="mt-1 flex items-center gap-2 truncate text-sm text-muted">
                    <Mail size={14} />
                    {selectedStudent.email}
                  </p>

                  <span className="mt-2 inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                    Student Account
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-border bg-background p-4">
                  <BookOpen size={19} className="text-brand" />
                  <p className="mt-3 text-2xl font-bold text-white">
                    {selectedStudent.totalEnrolledCourses}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Courses started
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-background p-4">
                  <CheckCircle2 size={19} className="text-emerald-400" />
                  <p className="mt-3 text-2xl font-bold text-white">
                    {selectedStudent.totalCompletedLessons}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Lessons completed
                  </p>
                </div>
              </div>

              <div>
                <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
                  <GraduationCap size={18} className="text-brand" />
                  Learning Progress
                </h4>

                {selectedStudent.enrolledCourses.length > 0 ? (
                  <div className="space-y-5">
                    {selectedStudent.enrolledCourses.map((course) => (
                      <div key={course.id}>
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <p className="truncate text-sm font-medium text-white">
                            {course.title}
                          </p>
                          <span className="shrink-0 text-xs font-semibold text-brand">
                            {course.percentage}%
                          </span>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-background">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-brand to-violet-400"
                            style={{
                              width: `${course.percentage}%`,
                            }}
                          />
                        </div>

                        <p className="mt-2 text-xs text-muted">
                          {course.completedLessons} of {course.totalLessons} lessons completed
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-border p-5 text-center">
                    <Clock3
                      size={25}
                      className="mx-auto mb-2 text-muted"
                    />
                    <p className="text-sm font-medium text-white">
                      No learning activity yet
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      This student hasn't completed any lessons.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t border-border p-5 sm:px-6">
              <button
                onClick={() => setSelectedStudent(null)}
                className="w-full rounded-xl border border-border py-3 text-sm font-semibold text-muted transition hover:bg-white/5 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Students;
