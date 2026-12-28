
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Search,
  BookOpen,
  Clock3,
  Users,
  Star,
  ArrowUpRight,
  SlidersHorizontal,
  GraduationCap,
  Sparkles,
} from "lucide-react";

import ProgressBar from "../../components/common/ProgressBar";

const MyCourses = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Courses");
  const [sortBy, setSortBy] = useState("popular");

  // Get published courses from Redux
  const courses = useSelector((state) =>
    (state.courses.items || []).filter(
      (course) => course.isPublished !== false
    )
  );

  // Get completed lessons for every course from Redux
  const progressByCourse = useSelector(
    (state) => state.progress.byCourse || {}
  );

  // Generate categories dynamically from available courses
  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(
        courses
          .map((course) => course.category)
          .filter(Boolean)
      ),
    ];

    return ["All Courses", ...uniqueCategories];
  }, [courses]);

  // Filter and sort courses
  const filteredCourses = useMemo(() => {
    let result = courses.filter((course) => {
      const matchesSearch =
        (course.title || "")
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        (course.instructor || "")
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All Courses" ||
        course.category === activeCategory;

      return matchesSearch && matchesCategory;
    });

    if (sortBy === "popular") {
      result.sort(
        (a, b) => (b.students || 0) - (a.students || 0)
      );
    } else if (sortBy === "rating") {
      result.sort(
        (a, b) => (b.rating || 0) - (a.rating || 0)
      );
    } else if (sortBy === "newest") {
      result.sort(
        (a, b) => Number(b.id) - Number(a.id)
      );
    }

    return result;
  }, [courses, search, activeCategory, sortBy]);

  return (
    <div className="space-y-7">
      {/* Page heading */}
      <section className="relative overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-r from-[#25164b] via-[#211a43] to-[#151b35] p-6 sm:p-8">
        <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-xs text-violet-300">
            <Sparkles size={14} />
            EXPLORE YOUR POTENTIAL
          </div>

          <h1 className="text-2xl font-bold sm:text-3xl">
            Discover your next skill.
          </h1>

          <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300">
            Explore expert-led courses, develop new skills and
            take your learning journey to the next level.
          </p>

          <div className="mt-6 flex flex-wrap gap-5 text-xs text-slate-300">
            <span className="flex items-center gap-2">
              <BookOpen size={16} className="text-violet-300" />
              {courses.length} courses
            </span>

            <span className="flex items-center gap-2">
              <GraduationCap size={17} className="text-violet-300" />
              Learn at your own pace
            </span>
          </div>
        </div>
      </section>

      {/* Search and filter */}
      <section className="space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold">Explore Courses</h2>
            <p className="mt-1 text-xs text-muted">
              Find the perfect course for your goals.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1 sm:w-72">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses or instructors..."
                className="w-full rounded-xl border border-border bg-surface py-3 pl-11 pr-4 text-sm outline-none transition focus:border-violet-500"
              />
            </div>

            <div className="relative">
              <SlidersHorizontal
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full appearance-none rounded-xl border border-border bg-surface py-3 pl-9 pr-8 text-sm outline-none focus:border-violet-500"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Top Rated</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category filters */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-xl px-4 py-2.5 text-xs font-medium transition ${
                activeCategory === category
                  ? "bg-violet-500 text-white shadow-lg shadow-violet-950/30"
                  : "border border-border bg-surface text-muted hover:border-violet-500/40 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Course count */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div>
          <h2 className="font-semibold">Available Courses</h2>
          <p className="mt-1 text-xs text-muted">
            Showing {filteredCourses.length} of {courses.length} courses
          </p>
        </div>
      </div>

      {/* Course cards */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredCourses.map((course) => {
            const completedLessonIds =
              progressByCourse[String(course.id)] || [];

            const totalLessons = (course.modules || []).reduce(
              (total, module) =>
                total + (module.lessons?.length || 0),
              0
            );

            const completedLessons = Math.min(
              completedLessonIds.length,
              totalLessons
            );

            const progress = totalLessons
              ? Math.round(
                  (completedLessons / totalLessons) * 100
                )
              : 0;

            return (
              <article
                key={course.id}
                className="group overflow-hidden rounded-2xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl hover:shadow-black/10"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  {course.image ? (
                    <img
                      src={course.image}
                      alt={course.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-violet-500/10">
                      <BookOpen size={45} className="text-violet-400" />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                  <span className="absolute left-4 top-4 rounded-lg border border-white/10 bg-black/50 px-3 py-1.5 text-[10px] font-medium text-white backdrop-blur-md">
                    {course.category}
                  </span>

                  <span className="absolute right-4 top-4 rounded-lg bg-violet-500 px-3 py-1.5 text-[10px] font-semibold text-white">
                    {course.level || "Beginner"}
                  </span>

                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-xs text-white">
                    <Star size={14} className="fill-amber-400 text-amber-400" />
                    {course.rating || "New"}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4 p-5">
                  <div>
                    <h3 className="line-clamp-1 text-base font-semibold transition group-hover:text-violet-300">
                      {course.title}
                    </h3>

                    <p className="mt-2 text-xs text-muted">
                      By {course.instructor || "LearnHub"}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 border-b border-border pb-4 text-xs text-muted">
                    <span className="flex items-center gap-1.5">
                      <Clock3 size={14} />
                      {course.duration || "Self-paced"}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <BookOpen size={14} />
                      {totalLessons} lessons
                    </span>

                    <span className="flex items-center gap-1.5">
                      <Users size={14} />
                      {(course.students || 0).toLocaleString()}
                    </span>
                  </div>

                  {/* Actual Redux progress */}
                  <div>
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="text-muted">Your progress</span>

                      <span className="font-semibold text-violet-400">
                        {progress}%
                      </span>
                    </div>

                    <ProgressBar progress={progress} />

                    <p className="mt-2 text-[11px] text-muted">
                      {completedLessons} of {totalLessons} lessons completed
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <p className="text-xs text-muted">Course access</p>
                      <p className="mt-1 text-sm font-semibold text-emerald-400">
                        {course.price || "Free"}
                      </p>
                    </div>

                    <Link
                      to={`/courses/${course.id}`}
                      className="flex items-center gap-2 rounded-xl bg-violet-500/10 px-4 py-2.5 text-xs font-semibold text-violet-300 transition hover:bg-violet-500 hover:text-white"
                    >
                      {progress === 100
                        ? "Review course"
                        : progress > 0
                          ? "Continue learning"
                          : "View course"}
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-surface p-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
            <Search size={25} />
          </div>

          <h3 className="mt-4 font-semibold">No courses found</h3>

          <p className="mt-2 text-sm text-muted">
            Try another search term or category.
          </p>

          <button
            onClick={() => {
              setSearch("");
              setActiveCategory("All Courses");
            }}
            className="mt-5 text-sm font-semibold text-violet-400 hover:text-violet-300"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
};

export default MyCourses;

