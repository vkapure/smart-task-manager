import { request } from "./apiClient";

export function login({ email, password }) {
  // FastAPI's OAuth2PasswordRequestForm expects form fields instead of JSON,
  // and calls the email "username".
  const body = new URLSearchParams({ username: email, password });
  return request("/auth/login", { method: "POST", body, auth: false });
}

export function signup({ name, email, password }) {
  const body = { name, email, password };
  return request("/auth/signup", { method: "POST", body, auth: false });
}

export function getCurrentUser() {
  return request("/auth/me");
}

export function requestPasswordReset(email) {
  const body = { email };
  return request("/auth/forgot-password", { method: "POST", body, auth: false });
}

export function resetPassword({ token, newPassword }) {
  const body = { token, new_password: newPassword };
  return request("/auth/reset-password", { method: "POST", body, auth: false });
}

export function updateProfile({ name, email }) {
  return request("/auth/me", { method: "PATCH", body: { name, email } });
}

export function changePassword({ currentPassword, newPassword }) {
  const body = { current_password: currentPassword, new_password: newPassword };
  return request("/auth/change-password", { method: "POST", body });
}
