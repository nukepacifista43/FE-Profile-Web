// src/utils/guestApi.js

// Base URL API (Vite):
// DEV:  http://31.97.145.156:3001
// PROD: http://api.duniaonlinelancar.online
const DEFAULT_BASE =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_API_BASE_URL) ||
  "http://31.97.145.156:3001";

export const API_BASE_URL = DEFAULT_BASE;

// -----------------------------
// Helpers
// -----------------------------
function joinUrl(base, path) {
  const b = String(base || "").replace(/\/+$/, "");
  const p = String(path || "").replace(/^\/+/, "");
  return `${b}/${p}`;
}

function toQuery(params = {}) {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v === undefined || v === null || v === "") return;
    sp.set(k, String(v));
  });
  const qs = sp.toString();
  return qs ? `?${qs}` : "";
}

async function request(path, { method = "GET", params, signal } = {}) {
  const url = joinUrl(API_BASE_URL, path) + toQuery(params);

  let res;
  try {
    res = await fetch(url, {
      method,
      headers: { Accept: "application/json" },
      signal,
    });
  } catch (err) {
    throw {
      ok: false,
      status: 0,
      message: "Network error",
      error: err?.message || String(err),
      url,
    };
  }

  const contentType = res.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await res.json().catch(() => null)
    : await res.text().catch(() => null);

  if (!res.ok) {
    const message =
      data?.message ||
      (typeof data === "string" ? data : null) ||
      "Request failed";

    throw {
      ok: false,
      status: res.status,
      message,
      error: data?.error || null,
      data,
      url,
    };
  }

  return data;
}

// -----------------------------
// Guest / Public Endpoints
// -----------------------------

// test routes
export const pingPublic = (opts) => request("/v1/api", opts);
export const pingGuest = (opts) => request("/v1/api/guest/read", opts);

// profile (published)
export const getProfiles = (opts) => request("/v1/api/guest/profile/read", opts);
export const getProfileById = (profile_id, opts) =>
  request(`/v1/api/guest/profile/read/${profile_id}`, opts);

// buku (published) + pagination via query params (kalau backend support)
export const getBukuList = ({ page = 1, limit = 10, signal } = {}) =>
  request("/v1/api/guest/buku/read", { params: { page, limit }, signal });

export const getBukuById = (buku_id, opts) =>
  request(`/v1/api/guest/buku/read/${buku_id}`, opts);

// beranda (published)
export const getBerandaList = (opts) =>
  request("/v1/api/guest/beranda/read", opts);

export const getBerandaById = (beranda_id, opts) =>
  request(`/v1/api/guest/beranda/read/${beranda_id}`, opts);

// kelurahan (aktif)
export const getKelurahanList = (opts) =>
  request("/v1/api/guest/kelurahan/read", opts);

export const getKelurahanById = (kelurahan_id, opts) =>
  request(`/v1/api/guest/kelurahan/read/${kelurahan_id}`, opts);
