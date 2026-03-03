// // src/contexts/GuestDataContext.jsx
// import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
// import { getBerandaList, getBukuList, getProfiles } from "../utils/guestApi";

// const GuestDataContext = createContext(null);

// export function GuestDataProvider({ children }) {
//   const [beranda, setBeranda] = useState(null);
//   const [profiles, setProfiles] = useState([]);
//   const [buku, setBuku] = useState([]);
//   const [bukuPagination, setBukuPagination] = useState(null);

//   const [loading, setLoading] = useState({
//     bootstrap: false,
//     beranda: false,
//     profiles: false,
//     buku: false,
//   });

//   const [error, setError] = useState(null);

//   // ---------- fetchers ----------
//   const fetchBeranda = async ({ signal } = {}) => {
//     setLoading((s) => ({ ...s, beranda: true }));
//     try {
//       const res = await getBerandaList({ signal });
//       const row = res?.data?.[0] || null;
//       setBeranda(row);
//       return row;
//     } catch (e) {
//       setError(e);
//       throw e;
//     } finally {
//       setLoading((s) => ({ ...s, beranda: false }));
//     }
//   };

//   const fetchProfiles = async ({ signal } = {}) => {
//     setLoading((s) => ({ ...s, profiles: true }));
//     try {
//       const res = await getProfiles({ signal });
//       const rows = res?.data || [];
//       setProfiles(rows);
//       return rows;
//     } catch (e) {
//       setError(e);
//       throw e;
//     } finally {
//       setLoading((s) => ({ ...s, profiles: false }));
//     }
//   };

//   const fetchBuku = async ({ page = 1, limit = 10, signal } = {}) => {
//     setLoading((s) => ({ ...s, buku: true }));
//     try {
//       const res = await getBukuList({ page, limit, signal });
//       setBuku(res?.data || []);
//       setBukuPagination(res?.pagination || null);
//       return res;
//     } catch (e) {
//       setError(e);
//       throw e;
//     } finally {
//       setLoading((s) => ({ ...s, buku: false }));
//     }
//   };

//   // ---------- bootstrap ----------
//   useEffect(() => {
//     const ac = new AbortController();
//     setLoading((s) => ({ ...s, bootstrap: true }));
//     setError(null);

//     Promise.allSettled([
//       fetchBeranda({ signal: ac.signal }),
//       fetchProfiles({ signal: ac.signal }),
//       fetchBuku({ page: 1, limit: 10, signal: ac.signal }),
//     ]).finally(() => {
//       setLoading((s) => ({ ...s, bootstrap: false }));
//     });

//     return () => ac.abort();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const value = useMemo(
//     () => ({
//       // data
//       beranda,
//       profiles,
//       buku,
//       bukuPagination,

//       // status
//       loading,
//       error,

//       // actions
//       fetchBeranda,
//       fetchProfiles,
//       fetchBuku,
//       setError,
//     }),
//     [beranda, profiles, buku, bukuPagination, loading, error]
//   );

//   return <GuestDataContext.Provider value={value}>{children}</GuestDataContext.Provider>;
// }

// export function useGuestData() {
//   const ctx = useContext(GuestDataContext);
//   if (!ctx) throw new Error("useGuestData must be used within GuestDataProvider");
//   return ctx;
// }