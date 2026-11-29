import { fmtDate } from "../api";
import { Loading, useSession } from "../components/ui";
import { greeting } from "../lib/greet";

export default function Login() {
  const { meta, signIn } = useSession();
  return (
    <div style={{ minHeight: "100%", display: "grid", placeItems: "center", padding: 24 }}>
      <div style={{ width: "min(880px, 100%)" }} className="stack">
        <div className="row" style={{ gap: 20, alignItems: "flex-end" }}>
          <span className="tag lg" aria-hidden><b>ID</b><small>BoviID</small></span>
          <div>
            <h1 style={{ fontSize: 38 }}>Паспорт каждой коровы — от рождения до сегодня</h1>
            <p className="muted" style={{ marginTop: 8, maxWidth: "62ch" }}>
              Реестр, осеменения, отёлы, удои, лечение, прививки, перемещения и выбытие молочного комплекса —
              в одном месте вместо девяти таблиц.
            </p>
          </div>
        </div>
        <h2 style={{ marginTop: 24 }}>{greeting()}! Кто вы на ферме?</h2>
        <p className="muted">Пароль не нужен — выберите должность, и BoviID покажет ваш план на сегодня.</p>
        {!meta ? (
          <Loading what="Подключаемся к серверу" />
        ) : (
          <div className="grid g2">
            {meta.users.map((u) => (
              <button key={u.key} className="panel panel-pad" style={{ textAlign: "left", cursor: "pointer" }}
                onClick={() => signIn(u)}>
                <h3>{u.role_label}</h3>
                <p className="muted" style={{ marginTop: 4 }}>{u.name}</p>
                <p className="faint" style={{ marginTop: 8 }}>Вносит: {u.duties}</p>
              </button>
            ))}
          </div>
        )}
        {meta && (
          <p className="faint">
            Демо-версия на данных комплекса по {fmtDate(meta.as_of)}. Пароли не нужны: роль определяет, какие записи
            можно вносить. Просматривать паспорта может каждый.
          </p>
        )}
      </div>
    </div>
  );
}
