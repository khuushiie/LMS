import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Plus,
  Search,
  BookOpen,
  Users,
  Clock,
  Star,
  MoreVertical,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  X,
  GraduationCap,
  Filter,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import {
  addCourse,
  updateCourse,
  deleteCourse,
  toggleCoursePublish,
  selectAllCourses,
} from "../../features/courses/courseSlice";

const categories = [
  "All Categories",
  "Web Development",
  "Programming",
  "UI/UX Design",
  "Data Science",
];

const emptyForm = {
  title: "",
  category: "Web Development",
  instructor: "",
  duration: "",
  level: "Beginner",
  price: "Free",
  description: "",
  image: "",
  skills: "",
};

const ManageCourses = () => {
  const dispatch = useDispatch();

  const courses = useSelector(selectAllCourses);
  const { loading, error } = useSelector((state) => state.courses);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [status, setStatus] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [menuOpen, setMenuOpen] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  const publishedCount = courses.filter(
    (course) => course.isPublished !== false
  ).length;

  const draftCount = courses.length - publishedCount;

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.instructor.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All Categories" || course.category === category;

      const isPublished = course.isPublished !== false;

      const matchesStatus =
        status === "All" ||
        (status === "Published" && isPublished) ||
        (status === "Draft" && !isPublished);

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [courses, search, category, status]);

  const openAddModal = () => {
    setEditingCourse(null);
    setForm(emptyForm);
    setFormError("");
    setModalOpen(true);
    setMenuOpen(null);
  };

  const openEditModal = (course) => {
    setEditingCourse(course);

    setForm({
      title: course.title || "",
      category: course.category || "Web Development",
      instructor: course.instructor || "",
      duration: course.duration || "",
      level: course.level || "Beginner",
      price: course.price || "Free",
      description: course.description || "",
      image: course.image || "",
      skills: (course.skills || []).join(", "),
    });

    setFormError("");
    setMenuOpen(null);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingCourse(null);
    setForm(emptyForm);
    setFormError("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (
      !form.title.trim() ||
      !form.instructor.trim() ||
      !form.duration.trim() ||
      !form.description.trim()
    ) {
      setFormError("Please fill in all required fields.");
      return;
    }

    const courseData = {
      title: form.title.trim(),
      category: form.category,
      instructor: form.instructor.trim(),
      duration: form.duration.trim(),
      level: form.level,
      price: form.price.trim() || "Free",
      description: form.description.trim(),
      image: form.image.trim(),
      skills: form.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
    };

    try {
      if (editingCourse) {
        await dispatch(
          updateCourse({
            id: editingCourse.id,
            updates: courseData,
          })
        ).unwrap();
      } else {
        await dispatch(addCourse(courseData)).unwrap();
      }

      closeModal();
    } catch (err) {
      setFormError(
        typeof err === "string"
          ? err
          : "Unable to save course. Please try again."
      );
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;

    try {
      await dispatch(deleteCourse(deleteTarget.id)).unwrap();
      setDeleteTarget(null);
    } catch (err) {
      setFormError(
        typeof err === "string" ? err : "Unable to delete course."
      );
      setDeleteTarget(null);
    }
  };

  const handlePublish = async (course) => {
    setMenuOpen(null);

    try {
      await dispatch(toggleCoursePublish(course.id)).unwrap();
    } catch (err) {
      console.error("Publish action failed:", err);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-brand">
            CONTENT MANAGEMENT
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Manage Courses
          </h1>

          <p className="mt-2 text-sm text-muted">
            Create, organize and manage your learning programs.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark"
        >
          <Plus size={19} />
          Add New Course
        </button>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">Total Courses</p>
            <BookOpen className="text-brand" size={21} />
          </div>

          <p className="mt-3 text-3xl font-bold text-white">
            {courses.length}
          </p>

          <p className="mt-1 text-xs text-muted">Across all categories</p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">Published Courses</p>
            <CheckCircle2 className="text-emerald-400" size={21} />
          </div>

          <p className="mt-3 text-3xl font-bold text-white">
            {publishedCount}
          </p>

          <p className="mt-1 text-xs text-muted">Visible to students</p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">Draft Courses</p>
            <EyeOff className="text-amber-400" size={21} />
          </div>

          <p className="mt-3 text-3xl font-bold text-white">
            {draftCount}
          </p>

          <p className="mt-1 text-xs text-muted">Not published yet</p>
        </div>
      </section>

      {/* Search and filters */}
      <section className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses or instructors..."
              className="w-full rounded-xl border border-border bg-background py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-muted focus:border-brand"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1 sm:w-52">
              <Filter
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full appearance-none rounded-xl border border-border bg-background py-3 pl-10 pr-9 text-sm text-white outline-none focus:border-brand"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
              />
            </div>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-xl border border-border bg-background px-4 py-3 text-sm text-white outline-none focus:border-brand"
            >
              <option value="All">All Status</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
        </div>
      </section>

      {/* Error message */}
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {/* Course listing */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">
              All Courses
            </h2>

            <p className="mt-1 text-xs text-muted">
              Showing {filteredCourses.length} of {courses.length} courses
            </p>
          </div>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
            {filteredCourses.map((course) => {
              const published = course.isPublished !== false;

              return (
                <article
                  key={course.id}
                  className={`group relative rounded-2xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl hover:shadow-brand/5 ${
                    menuOpen === course.id ? "z-40" : "z-0"
                  }`}
                >
                  {/* Image section */}
                  <div className="relative h-48 rounded-t-2xl bg-background">

                    {/* Image and badges are clipped inside this wrapper */}
                    <div className="absolute inset-0 overflow-hidden rounded-t-2xl">
                      {course.image ? (
                        <img
                          src={course.image}
                          alt={course.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-gradient-to-br from-violet-600/20 to-cyan-500/10">
                          <GraduationCap
                            size={54}
                            className="text-brand/60"
                          />
                        </div>
                      )}

                      <div className="absolute left-4 top-4">
                        <span className="rounded-lg border border-white/10 bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                          {course.category}
                        </span>
                      </div>

                      <div className="absolute right-4 top-4">
                        <span
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold backdrop-blur-md ${
                            published
                              ? "bg-emerald-500/90 text-white"
                              : "bg-amber-500/90 text-white"
                          }`}
                        >
                          {published ? "Published" : "Draft"}
                        </span>
                      </div>
                    </div>

                    {/* Dropdown menu - outside the image clipping wrapper */}
                    <div className="absolute bottom-4 right-4 z-50">
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() =>
                            setMenuOpen(
                              menuOpen === course.id ? null : course.id
                            )
                          }
                          className="rounded-lg border border-white/20 bg-black/60 p-2 text-white backdrop-blur-md transition hover:bg-black/80"
                        >
                          <MoreVertical size={19} />
                        </button>

                        {menuOpen === course.id && (
                          <div className="absolute bottom-12 right-0 z-[60] w-48 overflow-hidden rounded-xl border border-border bg-[#1B1B2E] py-1 shadow-2xl">
                            <button
                              type="button"
                              onClick={() => openEditModal(course)}
                              className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-gray-300 hover:bg-white/5 hover:text-white"
                            >
                              <Pencil size={16} />
                              Edit Course
                            </button>

                            <button
                              type="button"
                              onClick={() => handlePublish(course)}
                              className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-gray-300 hover:bg-white/5 hover:text-white"
                            >
                              {published ? (
                                <EyeOff size={16} />
                              ) : (
                                <Eye size={16} />
                              )}
                              {published ? "Unpublish" : "Publish"}
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setDeleteTarget(course);
                                setMenuOpen(null);
                              }}
                              className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-red-400 hover:bg-red-500/10"
                            >
                              <Trash2 size={16} />
                              Delete Course
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Course details */}
                  <div className="rounded-b-2xl p-5">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <span className="rounded-md bg-brand/10 px-2.5 py-1 text-xs font-medium text-brand">
                        {course.level}
                      </span>

                      <span className="flex items-center gap-1 text-xs text-amber-400">
                        <Star size={14} fill="currentColor" />
                        {course.rating || "New"}
                      </span>
                    </div>

                    <h3 className="line-clamp-1 text-lg font-bold text-white">
                      {course.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-muted">
                      {course.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                      <div className="flex items-center gap-2 text-xs text-muted">
                        <Users size={15} />
                        {course.students || 0} students
                      </div>

                      <div className="flex items-center gap-2 text-xs text-muted">
                        <Clock size={15} />
                        {course.duration}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="min-w-0">
                        <p className="text-xs text-muted">Instructor</p>

                        <p className="mt-1 truncate text-sm font-medium text-white">
                          {course.instructor}
                        </p>
                      </div>

                      <span className="rounded-lg bg-background px-3 py-2 text-sm font-bold text-emerald-400">
                        {course.price || "Free"}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-surface px-5 py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
              <BookOpen size={27} />
            </div>

            <h3 className="text-lg font-semibold text-white">
              No courses found
            </h3>

            <p className="mt-2 text-sm text-muted">
              Try changing your search or filters.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All Categories");
                setStatus("All");
              }}
              className="mt-5 text-sm font-semibold text-brand hover:text-violet-300"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* Add / Edit modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <div>
                <h2 className="text-xl font-bold text-white">
                  {editingCourse ? "Edit Course" : "Create New Course"}
                </h2>

                <p className="mt-1 text-xs text-muted">
                  Enter the course information below.
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-muted transition hover:bg-white/5 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="max-h-[65vh] space-y-5 overflow-y-auto p-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      Course Title *
                    </label>

                    <input
                      name="title"
                      value={form.title}
                      onChange={handleChange}
                      placeholder="e.g. Complete React Developer"
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-white outline-none placeholder:text-muted focus:border-brand"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      Category *
                    </label>

                    <select
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-white outline-none focus:border-brand"
                    >
                      {categories.slice(1).map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      Instructor *
                    </label>

                    <input
                      name="instructor"
                      value={form.instructor}
                      onChange={handleChange}
                      placeholder="Instructor name"
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-white outline-none placeholder:text-muted focus:border-brand"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      Duration *
                    </label>

                    <input
                      name="duration"
                      value={form.duration}
                      onChange={handleChange}
                      placeholder="e.g. 24 hours"
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-white outline-none placeholder:text-muted focus:border-brand"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      Difficulty Level
                    </label>

                    <select
                      name="level"
                      value={form.level}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-white outline-none focus:border-brand"
                    >
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      Price
                    </label>

                    <input
                      name="price"
                      value={form.price}
                      onChange={handleChange}
                      placeholder="Free or ₹999"
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-white outline-none placeholder:text-muted focus:border-brand"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      Course Image URL
                    </label>

                    <input
                      name="image"
                      value={form.image}
                      onChange={handleChange}
                      placeholder="https://..."
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-white outline-none placeholder:text-muted focus:border-brand"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      Skills (comma separated)
                    </label>

                    <input
                      name="skills"
                      value={form.skills}
                      onChange={handleChange}
                      placeholder="React, JavaScript, Redux"
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-white outline-none placeholder:text-muted focus:border-brand"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      Course Description *
                    </label>

                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Describe what students will learn..."
                      className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-white outline-none placeholder:text-muted focus:border-brand"
                    />
                  </div>
                </div>

                {formError && (
                  <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                    {formError}
                  </div>
                )}
              </div>

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-border px-6 py-5 sm:flex-row">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-xl border border-border px-5 py-3 text-sm font-semibold text-muted transition hover:bg-white/5 hover:text-white"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading
                    ? "Saving..."
                    : editingCourse
                      ? "Save Changes"
                      : "Create Course"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-2xl">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
              <Trash2 size={23} />
            </div>

            <h2 className="text-xl font-bold text-white">
              Delete this course?
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-white">
                {deleteTarget.title}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-border px-5 py-3 text-sm font-semibold text-muted hover:text-white"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={loading}
                className="rounded-xl bg-red-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-600 disabled:opacity-60"
              >
                {loading ? "Deleting..." : "Delete Course"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageCourses;