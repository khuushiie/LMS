import { useDispatch, useSelector } from "react-redux";
import {
  toggleLesson,
  selectCourseProgress,
} from "../../features/progress/progressSlice";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  GraduationCap,
  Play,
  PlayCircle,
  Star,
  Users,
  Video,
  Award,
  Lock,
} from "lucide-react";

import ProgressBar from "../../components/common/ProgressBar";

const CourseDetails = () => {
  const { courseId } = useParams();

  const course = useSelector((state) =>
    (state.courses.items || []).find(
      (item) =>
        String(item.id) === String(courseId) && item.isPublished !== false,
    ),
  );

  const dispatch = useDispatch();

  const completedLessonIds = useSelector((state) =>
    selectCourseProgress(state, courseId),
  );

  const [expandedModule, setExpandedModule] = useState(0);

  if (!course) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-5">
        <div className="w-20 h-20 rounded-3xl bg-brand/10 flex items-center justify-center mb-5">
          <BookOpen size={34} className="text-brand" />
        </div>

        <h2 className="text-2xl font-bold text-white">Course not found</h2>

        <p className="text-muted mt-2">
          The course you're looking for doesn't exist.
        </p>

        <Link
          to="/courses"
          className="mt-6 px-6 py-3 rounded-xl bg-brand text-white font-semibold hover:bg-brand-dark transition"
        >
          Browse Courses
        </Link>
      </div>
    );
  }

  const modules = Array.isArray(course.modules) ? course.modules : [];

  const totalLessons = modules.reduce(
    (total, module) => total + (module.lessons?.length || 0),
    0,
  );

  const completedLessons = completedLessonIds.length;

  const progress = totalLessons
    ? Math.round((completedLessons / totalLessons) * 100)
    : 0;

  const getLessonTitle = (lesson) =>
    typeof lesson === "string"
      ? lesson
      : lesson.title || lesson.name || "Untitled lesson";

  const getLessonDuration = (lesson) =>
    typeof lesson === "object" && lesson.duration ? lesson.duration : "10 min";

  return (
    <div className="space-y-8 pb-10">
      {/* Back navigation */}
      <Link
        to="/courses"
        className="inline-flex items-center gap-2 text-muted hover:text-white transition"
      >
        <ArrowLeft size={18} />
        Back to Courses
      </Link>

      {/* Course Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#1d1837]">
        <div className="absolute -right-20 -top-28 w-96 h-96 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="absolute -left-20 bottom-0 w-72 h-72 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 p-6 md:p-9">
          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="px-3 py-1.5 rounded-full bg-violet-500/15 text-violet-300 text-xs font-semibold">
                {course.category}
              </span>

              <span className="px-3 py-1.5 rounded-full bg-white/10 text-gray-300 text-xs">
                {course.level}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight max-w-2xl">
              {course.title}
            </h1>

            <p className="text-gray-300 leading-7 mt-4 max-w-2xl">
              {course.description}
            </p>

            <div className="flex flex-wrap gap-x-6 gap-y-3 mt-6 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <Star size={16} className="text-yellow-400" />
                {course.rating || "4.8"} Rating
              </div>

              <div className="flex items-center gap-2">
                <Users size={16} />
                {course.students || 0} Students
              </div>

              <div className="flex items-center gap-2">
                <Clock3 size={16} />
                {course.duration}
              </div>

              <div className="flex items-center gap-2">
                <BookOpen size={16} />
                {totalLessons} Lessons
              </div>
            </div>

            <div className="flex items-center gap-3 mt-7">
              <div className="w-11 h-11 rounded-full bg-violet-500/20 flex items-center justify-center">
                <GraduationCap className="text-violet-300" />
              </div>

              <div>
                <p className="text-xs text-gray-400">Course instructor</p>
                <p className="text-sm font-semibold text-white">
                  {course.instructor}
                </p>
              </div>
            </div>
          </div>

          {/* Course Image */}
          <div className="relative min-h-[220px] lg:min-h-full rounded-2xl overflow-hidden bg-[#302651]">
            {course.image ? (
              <img
                src={course.image}
                alt={course.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <BookOpen size={70} className="text-violet-300/50" />
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-5 right-5">
              <p className="text-xs text-gray-300">Your learning journey</p>
              <p className="text-2xl font-bold text-white mt-1">
                {progress}% Completed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-7">
        {/* Curriculum */}
        <div className="space-y-6">
          {/* About */}
          <section className="bg-surface border border-border rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white">About this course</h2>

            <p className="text-muted leading-7 mt-4">{course.description}</p>

            <h3 className="text-sm font-semibold text-white mt-6 mb-3">
              What you'll learn
            </h3>

            <div className="grid sm:grid-cols-2 gap-3">
              {(course.skills || []).map((skill, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2 text-sm text-gray-300"
                >
                  <CheckCircle2
                    size={17}
                    className="text-emerald-400 shrink-0 mt-0.5"
                  />
                  {skill}
                </div>
              ))}
            </div>
          </section>

          {/* Curriculum */}
          <section>
            <div className="flex flex-wrap justify-between items-end gap-3 mb-5">
              <div>
                <h2 className="text-xl font-bold text-white">
                  Course Curriculum
                </h2>
                <p className="text-sm text-muted mt-1">
                  {modules.length} modules · {totalLessons} lessons
                </p>
              </div>

              <span className="text-sm text-brand font-semibold">
                {completedLessons} / {totalLessons} completed
              </span>
            </div>

            <div className="space-y-3">
              {modules.length > 0 ? (
                modules.map((module, index) => {
                  const lessons = Array.isArray(module.lessons)
                    ? module.lessons
                    : [];

                  const isExpanded = expandedModule === index;

                  return (
                    <div
                      key={index}
                      className="bg-surface border border-border rounded-2xl overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedModule(isExpanded ? -1 : index)
                        }
                        className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-white/[0.02] transition"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="w-11 h-11 rounded-xl bg-brand/10 flex items-center justify-center text-brand shrink-0">
                            <BookOpen size={20} />
                          </div>

                          <div className="min-w-0">
                            <h3 className="font-semibold text-white">
                              {module.title || `Module ${index + 1}`}
                            </h3>
                            <p className="text-xs text-muted mt-1">
                              {lessons.length} lessons
                            </p>
                          </div>
                        </div>

                        <ChevronDown
                          size={20}
                          className={`text-muted shrink-0 transition-transform ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="border-t border-border">
                          {lessons.map((lesson, lessonIndex) => {
                            const lessonTitle = getLessonTitle(lesson);
                            // Use the permanent ID from courseData.js.
                            // The fallback keeps older string-based lessons working.
                            const lessonId = lesson.id;

                            const isCompleted =
                              completedLessonIds.includes(lessonId);

                            return (
                              <div
                                key={lessonId}
                                className="flex items-center justify-between gap-3 px-5 py-4 border-b border-border last:border-0 hover:bg-white/[0.02] transition"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                                    <PlayCircle
                                      size={18}
                                      className="text-brand"
                                    />
                                  </div>

                                  <div className="min-w-0">
                                    <p className="text-sm text-gray-200">
                                      {lessonTitle}
                                    </p>

                                    <p className="text-xs text-muted mt-1">
                                      {getLessonDuration(lesson)}
                                    </p>
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() =>
                                    dispatch(
                                      toggleLesson({
                                        courseId,
                                        lessonId,
                                      }),
                                    )
                                  }
                                  title={
                                    isCompleted
                                      ? "Mark as incomplete"
                                      : "Mark as completed"
                                  }
                                  aria-label={
                                    isCompleted
                                      ? `Mark ${lessonTitle} as incomplete`
                                      : `Mark ${lessonTitle} as completed`
                                  }
                                  className={`w-9 h-9 rounded-lg flex items-center justify-center transition shrink-0 ${
                                    isCompleted
                                      ? "bg-emerald-500/15 text-emerald-400"
                                      : "bg-white/5 text-muted hover:bg-emerald-500/10 hover:text-emerald-400"
                                  }`}
                                >
                                  {isCompleted ? (
                                    <Check size={17} />
                                  ) : (
                                    <CheckCircle2 size={17} />
                                  )}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="bg-surface border border-border rounded-2xl p-6 text-muted">
                  Course curriculum will be available soon.
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Progress Sidebar */}
        <aside className="space-y-5">
          <section className="bg-surface border border-border rounded-2xl p-6 ">
            <h2 className="text-lg font-bold text-white">Your Progress</h2>

            <div className="mt-6 flex items-center justify-between">
              <span className="text-sm text-muted">Overall progress</span>
              <span className="text-lg font-bold text-brand">{progress}%</span>
            </div>

            <div className="mt-3">
              <ProgressBar progress={progress} height="10px" />
            </div>

            <p className="text-xs text-muted mt-3">
              {completedLessons} of {totalLessons} lessons completed
            </p>

            <div className="border-t border-border my-6" />

            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted flex items-center gap-2">
                  <Video size={16} />
                  Total lessons
                </span>
                <span className="text-white font-medium">{totalLessons}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  Completed
                </span>
                <span className="text-emerald-400 font-medium">
                  {completedLessons}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted flex items-center gap-2">
                  <Clock3 size={16} />
                  Remaining
                </span>
                <span className="text-white font-medium">
                  {Math.max(0, totalLessons - completedLessons)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const firstModule = modules.findIndex(
                  (module) => module.lessons?.length > 0,
                );

                if (firstModule !== -1) {
                  setExpandedModule(firstModule);
                }
              }}
              className="w-full mt-7 flex items-center justify-center gap-2 rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold py-3 transition"
            >
              <Play size={17} fill="currentColor" />
              Continue Learning
            </button>

            <p className="text-xs text-center text-muted mt-3">
              Keep learning at your own pace.
            </p>
          </section>

          <section className="rounded-2xl border border-violet-500/20 bg-gradient-to-br from-[#25164b] to-[#17172e] p-6">
            <div className="w-11 h-11 rounded-xl bg-violet-400/15 flex items-center justify-center mb-4">
              <Award className="text-violet-300" size={23} />
            </div>

            <h3 className="font-bold text-white">Earn your certificate</h3>

            <p className="text-sm text-gray-300 leading-6 mt-2">
              Complete all the lessons in this course to finish your learning
              journey.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default CourseDetails;
