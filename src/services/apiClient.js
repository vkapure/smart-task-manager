// Set VITE_API_URL (see .env.example) to use the real API. Without it the app
// runs in demo mode: mockServer.js answers the requests inside the browser.
const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");
const TOKEN_KEY = "accessToken";
const TIMEOUT_MS = 15000;

export const isDemoMode = !API_URL;

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status; // 0 when the server could not be reached
  }
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// AuthProvider uses this to log the user out when their session has expired.
let handleUnauthorized = () => {};

export function onUnauthorized(handler) {
  handleUnauthorized = handler;
}

// FastAPI sends { detail: "message" }, or { detail: [{ loc, msg }] } when the
// request body is invalid (422).
function getErrorMessage(data, status) {
  const detail = data?.detail;
  if (typeof detail === "string") {
    return detail;
  }
  if (Array.isArray(detail)) {
    return detail.map(({ loc, msg }) => `${loc.at(-1)}: ${msg}`).join(". ");
  }
  return `Something went wrong (error ${status}). Please try again.`;
}

async function sendToApi({ method, path, body, token }) {
  const isForm = body instanceof URLSearchParams;
  const headers = {};
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (body && !isForm) {
    headers["Content-Type"] = "application/json";
  }

  let response;
  try {
    response = await fetch(API_URL + path, {
      method,
      headers,
      body: body && !isForm ? JSON.stringify(body) : body,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new ApiError("Can't reach the server. Please try again.", 0);
  }

  const data = await response.json().catch(() => null); // 204 has no body
  return { status: response.status, data };
}

async function sendToMockServer(options) {
  const { handleRequest } = await import("./mockServer");
  return handleRequest(options);
}

// Every API call goes through here. Use `auth: false` for calls that work
// without being logged in.
export async function request(
  path,
  { method = "GET", body, auth = true } = {},
) {
  const token = auth ? getToken() : null;
  const send = isDemoMode ? sendToMockServer : sendToApi;
  const { status, data } = await send({ method, path, body, token });

  if (status >= 400) {
    // The token check ignores late answers from a session that already ended.
    if (status === 401 && auth && token === getToken()) {
      handleUnauthorized();
    }
    throw new ApiError(getErrorMessage(data, status), status);
  }
  return data;
}
