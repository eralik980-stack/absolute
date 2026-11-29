import { useCallback, useEffect, useState } from "react";
import { Navigate, NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { api, fmtDate, storedUser, storeUser, type User } from "./api";
import { Logo, SessionCtx, useApi, useSession, type Meta } from "./components/ui";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Workspace from "./pages/Workspace";
import Today from "./pages/Today";
import Herd from "./pages/Herd";
import Animals from "./pages/Animals";
import Passport from "./pages/Passport";
import Certificate from "./pages/Certificate";
import StopList from "./pages/StopList";
import DataQuality from "./pages/DataQuality";
import Analytics from "./pages/Analytics";
import Campaign from "./pages/Campaign";
import Scan from "./pages/Scan";

export default function App() {
  const [user, setUser] = useState<User | null>(storedUser());
  const [meta, setMeta] = useState<Meta | null>(null);
  const [toastMsg, setToast] = useState<{ msg: string; err?: boolean } | null>(null);
  const location = useLocation();

  const reloadMeta = useCallback(() => {
    api.get<Meta>("/api/meta").then(setMeta).catch(() => setMeta(null));
  }, []);
  useEffect(reloadMeta, [reloadMeta]);
  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(t);
  }, [toastMsg]);
  useEffect(() => {
    window.scrollTo(0, 0); // newer browsers return a promise here, so not returned from the effect
  }, [location.pathname]);

  const session = {
    user,
    meta,
    signIn: (u: User) => {
      storeUser(u);
      setUser(u);
    },
    signOut: () => {
      storeUser(null);
      setUser(null);
    },
    can: (perm: string) => !!user?.can.includes(perm),
    toast: (msg: string, err?: boolean) => setToast({ msg, err }),
    reloadMeta,
  };

  const printOnly = location.pathname.endsWith("/certificate");
  const passport = /^\/animals\/\d+$/.test(location.pathname);

  return (
    <SessionCtx.Provider value={session}>
      {!user ? (
        <Routes>
          <Route path="/" element={<Landing meta={meta} />} />
          <Route path="/vhod" element={<Login />} />
          <Route path="*" element={<Navigate to="/vhod" replace />} />
        </Routes>
      ) : printOnly ? (
        <Routes>
          <Route path="/animals/:id/certificate" element={<Certificate />} />
        </Routes>
      ) : (
        <div className="shell">
          <Top />
          <div id="main" className={passport ? "" : undefined} style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Workspace />} />
              <Route path="/vhod" element={<Navigate to="/" replace />} />
              <Route path="/animals/:id" element={<Passport />} />
              <Route path="*" element={<Page />} />
            </Routes>
          </div>
        </div>
      )}
      {toastMsg && <div className={`toast ${toastMsg.err ? "err" : ""}`} role="status">{toastMsg.msg}</div>}
    </SessionCtx.Provider>
  );
}

// the remaining sections keep the team's pages inside the standard content column
function Page() {
  return (
    <main className="main">
      <Routes>
        <Route path="/plan" element={<Today />} />
        <Route path="/herd" element={<Herd />} />
        <Route path="/animals" element={<Animals />} />
        <Route path="/stoplist" element={<StopList />} />
        <Route path="/data" element={<DataQuality />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/campaign" element={<Campaign />} />
        <Route path="/scan" element={<Scan />} />
        <Route path="*" element={<div className="empty">Такой страницы нет. <a href="/">К поиску</a></div>} />
      </Routes>
    </main>
  );
}

function Top() {
  const { user, meta, signOut } = useSession();
  const nav = useNavigate();
  const stop = useApi<{ count: number }>("/api/withdrawal");
  const [q, setQ] = useState("");
  const initials = (user?.surname ?? user?.name ?? "?").slice(0, 1).toUpperCase();
  return (
    <header className="top">
      <Logo />
      <nav className="nav" aria-label="Разделы">
        <NavLink to="/" end><Ico d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5" />Поиск</NavLink>
        <NavLink to="/plan"><Ico d="M4 5h16M4 12h16M4 19h10" />План дня</NavLink>
        <NavLink to="/herd"><Ico d="M4 20V10M10 20V4M16 20v-7M22 20H2" />Стадо</NavLink>
        <NavLink to="/stoplist">
          <Ico d="M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11zM5 5l14 14" />
          <span className="lbl-long">Стоп-лист</span><span className="lbl-short">Стоп</span>
          {stop.data && stop.data.count > 0 && <span className="count">{stop.data.count}</span>}
        </NavLink>
        <NavLink to="/analytics"><Ico d="M3 17l6-6 4 4 8-8M15 7h6v6" />Аналитика</NavLink>
        <NavLink to="/data"><Ico d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />Данные</NavLink>
      </nav>
      <form className="top-search" role="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) nav(`/animals?q=${encodeURIComponent(q.trim())}&status=all`); setQ(""); }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Кличка, номер, ИНЖ" aria-label="Быстрый поиск животного" />
      </form>
      <div className="who">
        <span className="avatar" aria-hidden>{initials}</span>
        <span className="who-name"><b>{user?.surname ?? user?.name}</b><br />{user?.role_label}{meta ? ` · данные на ${fmtDate(meta.as_of)}` : ""}</span>
        <button onClick={() => { signOut(); nav("/"); }}>Выйти</button>
      </div>
    </header>
  );
}

function Ico({ d }: { d: string }) {
  return (
    <svg className="ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
  );
}
