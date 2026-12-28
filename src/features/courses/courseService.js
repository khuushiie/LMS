
import { courses as initialCourses } from "./courseData";

const COURSES_KEY = "learnhub_courses";

const getStoredCourses = () => {
  try {
    const storedCourses = localStorage.getItem(COURSES_KEY);

    if (storedCourses) {
      return JSON.parse(storedCourses);
    }

    // First launch: save the original six courses.
    localStorage.setItem(COURSES_KEY, JSON.stringify(initialCourses));
    return initialCourses;
  } catch (error) {
    console.error("Error loading courses:", error);
    return initialCourses;
  }
};

const saveCourses = (courses) => {
  localStorage.setItem(COURSES_KEY, JSON.stringify(courses));
};

const courseService = {
  getCourses() {
    return getStoredCourses();
  },

  async addCourse(courseData) {
    const courses = getStoredCourses();

    const newId =
      courses.reduce((max, course) => {
        const id = Number(course.id);
        return Number.isFinite(id) ? Math.max(max, id) : max;
      }, 0) + 1;

    const newCourse = {
      id: newId,
      completedLessons: 0,
      progress: 0,
      students: 0,
      rating: 0,
      isPublished: true,
      skills: [],
      modules: [],
      ...courseData,
      id: newId,
    };

    const updatedCourses = [...courses, newCourse];
    saveCourses(updatedCourses);

    return newCourse;
  },

  async updateCourse({ id, updates }) {
    const courses = getStoredCourses();

    const updatedCourses = courses.map((course) =>
      String(course.id) === String(id)
        ? { ...course, ...updates, id: course.id }
        : course
    );

    const updatedCourse = updatedCourses.find(
      (course) => String(course.id) === String(id)
    );

    if (!updatedCourse) {
      throw new Error("Course not found.");
    }

    saveCourses(updatedCourses);
    return updatedCourse;
  },

  async deleteCourse(id) {
    const courses = getStoredCourses();

    const updatedCourses = courses.filter(
      (course) => String(course.id) !== String(id)
    );

    if (updatedCourses.length === courses.length) {
      throw new Error("Course not found.");
    }

    saveCourses(updatedCourses);
    return id;
  },

  async togglePublish(id) {
    const courses = getStoredCourses();

    const updatedCourses = courses.map((course) =>
      String(course.id) === String(id)
        ? { ...course, isPublished: !(course.isPublished ?? true) }
        : course
    );

    const updatedCourse = updatedCourses.find(
      (course) => String(course.id) === String(id)
    );

    if (!updatedCourse) {
      throw new Error("Course not found.");
    }

    saveCourses(updatedCourses);
    return updatedCourse;
  },
};

export default courseService;
