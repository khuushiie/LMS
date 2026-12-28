const USERS_KEY = "learnhub_users";
const SESSION_KEY = "learnhub_session";

const getUsers = () => {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
};

const authService = {
  async login({ email, password }) {
    await new Promise((resolve) => setTimeout(resolve, 600));

    // Demo admin account
    if (
      email === "admin@learnhub.com" &&
      password === "Admin@123"
    ) {
      const user = {
        id: "admin-1",
        name: "Admin",
        email,
        role: "admin",
      };

      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      return user;
    }

    const user = getUsers().find(
      (item) => item.email === email && item.password === password
    );

    if (!user) {
      throw new Error("Invalid email or password");
    }

    const { password: _, ...safeUser } = user;

    localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));

    return safeUser;
  },

  async signup(userData) {
    await new Promise((resolve) => setTimeout(resolve, 600));

    const users = getUsers();

    const exists = users.some(
      (user) => user.email === userData.email
    );

    if (exists) {
      throw new Error("An account with this email already exists");
    }

    const newUser = {
      id: crypto.randomUUID(),
      ...userData,
      role: "student",
    };

    users.push(newUser);

    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    const { password: _, ...safeUser } = newUser;

    localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));

    return safeUser;
  },

  async updateProfile(updates) {
    await new Promise((resolve) => setTimeout(resolve, 400));

    const currentUser = this.getCurrentUser();

    if (!currentUser) {
      throw new Error("User session not found. Please log in again.");
    }

    const updatedUser = {
      ...currentUser,
      ...updates,
      email: currentUser.email,
      role: currentUser.role,
      id: currentUser.id,
    };

    // Update registered user details
    const users = getUsers();

    const updatedUsers = users.map((user) => {
      if (user.id === currentUser.id) {
        return {
          ...user,
          ...updates,
          email: currentUser.email,
          role: currentUser.role,
          id: currentUser.id,
        };
      }

      return user;
    });

    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));

    // Update current session
    localStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));

    return updatedUser;
  },

  logout() {
    localStorage.removeItem(SESSION_KEY);
  },

  getCurrentUser() {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  },
};

export default authService;
