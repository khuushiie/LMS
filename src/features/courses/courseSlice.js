
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import courseService from "./courseService";

// Load all courses
export const fetchCourses = createAsyncThunk(
  "courses/fetchCourses",
  async (_, thunkAPI) => {
    try {
      return courseService.getCourses();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// Add course
export const addCourse = createAsyncThunk(
  "courses/addCourse",
  async (courseData, thunkAPI) => {
    try {
      return await courseService.addCourse(courseData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// Update course
export const updateCourse = createAsyncThunk(
  "courses/updateCourse",
  async ({ id, updates }, thunkAPI) => {
    try {
      return await courseService.updateCourse({ id, updates });
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// Delete course
export const deleteCourse = createAsyncThunk(
  "courses/deleteCourse",
  async (id, thunkAPI) => {
    try {
      return await courseService.deleteCourse(id);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// Publish / Unpublish course
export const toggleCoursePublish = createAsyncThunk(
  "courses/togglePublish",
  async (id, thunkAPI) => {
    try {
      return await courseService.togglePublish(id);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const initialState = {
  items: courseService.getCourses(),
  loading: false,
  error: null,
};

const courseSlice = createSlice({
  name: "courses",
  initialState,

  reducers: {
    clearCourseError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // Fetch courses
      .addCase(fetchCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add course
      .addCase(addCourse.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(addCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update course
      .addCase(updateCourse.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCourse.fulfilled, (state, action) => {
        state.loading = false;

        const index = state.items.findIndex(
          (course) => String(course.id) === String(action.payload.id)
        );

        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete course
      .addCase(deleteCourse.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCourse.fulfilled, (state, action) => {
        state.loading = false;

        state.items = state.items.filter(
          (course) => String(course.id) !== String(action.payload)
        );
      })
      .addCase(deleteCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Publish / Unpublish
      .addCase(toggleCoursePublish.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(toggleCoursePublish.fulfilled, (state, action) => {
        state.loading = false;

        const index = state.items.findIndex(
          (course) => String(course.id) === String(action.payload.id)
        );

        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(toggleCoursePublish.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCourseError } = courseSlice.actions;

// Selectors
export const selectAllCourses = (state) => state.courses.items;

export const selectCourseById = (state, courseId) =>
  state.courses.items.find(
    (course) => String(course.id) === String(courseId)
  );

export default courseSlice.reducer;

