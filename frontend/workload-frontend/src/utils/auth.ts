export const getUserRole = () => {
  return localStorage.getItem("role");
};

export const getUserName = () => {
  return localStorage.getItem("fullName");
};

export const getUserId = () => {
  return localStorage.getItem("userId");
};

export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export const logout = () => {
  localStorage.clear();
  window.location.href = "/";
};