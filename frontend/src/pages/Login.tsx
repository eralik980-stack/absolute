import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Loading, Logo, useSession } from "../components/ui";

/** Demo sign-in in one click: pick a role. The surname is optional (the demo employee's name otherwise);
 *  it labels the audit log; the server checks the role. */
export default function Login() {
  const { meta, signIn } = useSession();
  const nav = useNavigate();
  const [surname, setSurname] = useState("");
  const clean = surname.trim().replace(/\s+/g, " ");

  const enter = (key: string) => {
    const u = meta?.users.find((x) => x.key === key);
    if (!u) return;
    signIn({ ...u, surname: clean.length >= 2 ? clean : u.name.split(" ")[0] });
    nav("/", { replace: true });
  };
  const submit = (e: FormEvent) => e.preventDefault();

  return (
    <div className="signin">
      <div className="signin-card rise">
        <Logo />
        <h1 style={{ marginTop: 22 }}>Вход сотрудника</h1>
        <p className="muted" style={{ marginTop: 8 }}>Выберите должность — от неё зависит, какие записи вы сможете вносить. Пароль не нужен.</p>
        {!meta ? (
          <Loading what="Подключаемся к серверу" />
        ) : (
          <form onSubmit={submit} noValidate>
            <label className="field">
              Фамилия
              <input className="input" autoComplete="family-name" value={surname} maxLength={40}
                onChange={(e) => setSurname(e.target.value)} placeholder="Необязательно, например Ахметова" />
            </label>
            <div className="field" aria-label="Должность">
              <span style={{ fontSize: 14.5, fontWeight: 500, color: "var(--ink-2)" }}>Должность</span>
              <div className="roles">
                {meta.users.map((u) => (
                  <button type="button" key={u.key} className="role" onClick={() => enter(u.key)}>
                    <b>{u.role_label}</b>
                    <span>{u.duties}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span className="demo-badge">Демо-вход · без пароля</span>
              <Link to="/" className="faint">Назад</Link>
            </div>
            <p className="faint">
              В пилоте за этой формой будут учётные записи комплекса. Фамилия попадает в журнал изменений,
              права проверяет сервер по должности.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
