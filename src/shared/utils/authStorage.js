export const getStoredUser = () => {
  try {
    const data = localStorage.getItem("user");
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

export const getStoredToken = () => {
  return localStorage.getItem("token");
};

export const setAuthData = ({ user, token }) => {
  if (user) {
    localStorage.setItem("user", JSON.stringify(user));
  }

  if (token) {
    localStorage.setItem("token", token);
  }
};
// logout
export const clearAuthStorage = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("token");
  sessionStorage.removeItem("guest_fcm_token");
};