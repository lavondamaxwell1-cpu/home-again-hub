const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export function getToken() {
  return localStorage.getItem("hah_token");
}

export function getSavedUser() {
  try {
    return JSON.parse(localStorage.getItem("hah_user"));
  } catch {
    return null;
  }
}

export function saveSession(token, user) {
  localStorage.setItem("hah_token", token);
  localStorage.setItem("hah_user", JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem("hah_token");
  localStorage.removeItem("hah_user");
}

export async function fetchResources({
  category = "",
  search = "",
  city = "",
} = {}) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (search) params.set("search", search);
  if (city) params.set("city", city);
  if (category) params.set("category", category);
  if (search) params.set("search", search);
  const res = await fetch(`${API}/resources?${params}`);
  if (!res.ok) throw new Error("Could not load resources");
  return res.json();
}

async function authRequest(path, body) {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  saveSession(data.token, data.user);
  return data.user;
}

export function login(email, password) {
  return authRequest("/auth/login", { email, password });
}

export function register(name, email, password) {
  return authRequest("/auth/register", { name, email, password });
}

export async function addResource(resource) {
  const res = await fetch(`${API}/resources`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(resource),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Could not add resource");
  return data;
}
export async function getMe() {
  const res = await fetch(`${API}/users/me`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error("Could not load your account");
  return res.json();
}

export async function toggleFavorite(id) {
  const res = await fetch(`${API}/users/favorites/${id}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error("Could not update favorites");
  return res.json();
}

export async function toggleChecklistStep(stepId) {
  const res = await fetch(`${API}/users/checklist/${stepId}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error("Could not update checklist");
  return res.json();
}

export async function submitSuggestion(suggestion) {
  const res = await fetch(`${API}/suggestions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(suggestion),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Could not send suggestion");
  return data;
}

export async function fetchSuggestions() {
  const res = await fetch(`${API}/suggestions`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error("Could not load suggestions");
  return res.json();
}

export async function deleteSuggestion(id) {
  const res = await fetch(`${API}/suggestions/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error("Could not delete suggestion");
  return res.json();
}
