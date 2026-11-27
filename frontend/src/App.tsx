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
            <Routes>
              <Route path="/" element={<Today />} />
              <Route path="/herd" element={<Herd />} />
              <Route path="/animals" element={<Animals />} />
              <Route path="/animals/:id" element={<Passport />} />
              <Route path="/stoplist" element={<StopList />} />
              <Route path="/data" element={<DataQuality />} />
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
        <NavLink to="/" end>План дня</NavLink>
        <NavLink to="/animals">Животные</NavLink>
        <NavLink to="/herd">Стадо</NavLink>
        <NavLink to="/stoplist">
          Стоп-лист танка {stop.data && stop.data.count > 0 && <span className="count">{stop.data.count}</span>}
        </NavLink>
        <NavLink to="/data">Данные</NavLink>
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
