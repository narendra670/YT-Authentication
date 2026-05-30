const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

let accessToken = null;

export function setAccessToken(token) {
  accessToken = token;
}

export function getAccessToken() {
  return accessToken;
}

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const config = {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
  };
  if (options.body) config.body = JSON.stringify(options.body);
  if (options.method) config.method = options.method;

  let res = await fetch(url, config);

  if (res.status === 401 && accessToken) {
    const refreshRes = await fetch(`${API_BASE}/auth/refresh-token`, {
      credentials: "include",
    });
    if (refreshRes.ok) {
      const data = await refreshRes.json();
      accessToken = data.accessToken;
      config.headers.Authorization = `Bearer ${accessToken}`;
      res = await fetch(url, config);
    } else {
      accessToken = null;
      window.location.href = "/login";
      return res;
    }
  }
  return res;
}

export const api = {
  register: (body) => request("/auth/register", { method: "POST", body }),
  login: (body) => request("/auth/login", { method: "POST", body }),
  getMe: () => request("/auth/get-me"),
  logout: () => request("/auth/logout", { method: "GET" }),
  logoutAll: () => request("/auth/logout-all", { method: "GET" }),
  verifyEmail: (body) => request("/auth/verify-email", { method: "POST", body }),
};
