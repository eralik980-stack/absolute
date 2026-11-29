import { useCallback, useEffect, useState } from "react";
import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import { api, fmtDate, storedUser, storeUser, type User } from "./api";
import { SessionCtx, useApi, useSession, type Meta } from "./components/ui";
import Login from "./pages/Login";
import Today from "./pages/Today";
import Herd from "./pages/Herd";
import Animals from "./pages/Animals";
import Passport from "./pages/Passport";
import Certificate from "./pages/Certificate";
import StopList from "./pages/StopList";
import DataQuality from "./pages/DataQuality";
import Analytics from "./pages/Analytics";
import Campaign from "./pages/Campaign";
import { DEMO } from "./demo";
import QuickFind from "./components/QuickFind";
import { greeting } from "./lib/greet";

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

  return (
    <SessionCtx.Provider value={session}>
      {DEMO && (
        <div className="demo-bar" role="note">
          Демо-снимок данных · внесённые записи не сохраняются · полный код и запуск с базой:{" "}
          <a href="https://github.com/eralik980-stack/absolute" target="_blank" rel="noreferrer">github.com/eralik980-stack/absolute</a>
        </div>
      )}
      {!user ? (
        <Login />
      ) : printOnly ? (
        <Routes>
          <Route path="/animals/:id/certificate" element={<Certificate />} />
        </Routes>
      ) : (
        <div className="shell">
          <Side />
          <main className="main" id="main">
            <div className="topbar">
              <span className="hello">{greeting()}, {user.name.split(" ")[0]}</span>
              <QuickFind />
            </div>
            <Routes>
              <Route path="/" element={<Today />} />
              <Route path="/herd" element={<Herd />} />
              <Route path="/animals" element={<Animals />} />
              <Route path="/animals/:id" element={<Passport />} />
              <Route path="/stoplist" element={<StopList />} />
              <Route path="/data" element={<DataQuality />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/campaign" element={<Campaign />} />
              <Route path="*" element={<div className="empty">Такой страницы нет. <a href="/">На главную</a></div>} />
            </Routes>
          </main>
        </div>
      )}
      {toastMsg && <div className={`toast ${toastMsg.err ? "err" : ""}`} role="status">{toastMsg.msg}</div>}
    </SessionCtx.Provider>
  );
}

function Side() {
  const { user, meta, signOut } = useSession();
  const stop = useApi<{ count: number }>("/api/withdrawal");
  return (
    <aside className="side">
      <NavLink to="/" className="brand">
        <span className="tag sm" aria-hidden><b>ID</b></span>
        <span>BoviID<small>паспорт стада</small></span>
      </NavLink>
      <nav className="nav" aria-label="Разделы">
        <NavLink to="/" end><Ico d="M4 5h16M4 12h16M4 19h10" />План дня</NavLink>
        <NavLink to="/animals"><Ico d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5" />Животные</NavLink>
        <NavLink to="/herd"><Ico d="M4 20V10M10 20V4M16 20v-7M22 20H2" />Стадо</NavLink>
        <NavLink to="/stoplist">
          <Ico d="M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11zM5 5l14 14" />
          <span className="lbl-long">Стоп-лист танка</span><span className="lbl-short">Стоп-лист</span>
          {stop.data && stop.data.count > 0 && <span className="count">{stop.data.count}</span>}
        </NavLink>
        <NavLink to="/analytics"><Ico d="M3 17l6-6 4 4 8-8M15 7h6v6" />Аналитика</NavLink>
        <NavLink to="/data"><Ico d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />Данные</NavLink>
      </nav>
      {meta && <div className="asof">Данные на {fmtDate(meta.as_of)}</div>}
      <div className="who">
        <b>{user?.name}</b>
        {user?.role_label}
        <br />
        <button onClick={signOut}>Сменить роль</button>
      </div>
    </aside>
  );
}

function Ico({ d }: { d: string }) {
  return (
    <svg className="ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
  );
}
