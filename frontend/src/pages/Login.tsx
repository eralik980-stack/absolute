import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Loading, Mark, useSession } from "../components/ui";

/** Demo sign-in: surname + role. The surname labels the audit log; the server checks the role. */
export default function Login() {
  const { meta, signIn } = useSession();
  const nav = useNavigate();
  const [surname, setSurname] = useState("");
  const [role, setRole] = useState<string>("");
  const [touched, setTouched] = useState(false);
  const clean = surname.trim().replace(/\s+/g, " ");
  const ok = clean.length >= 2 && !!role;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const u = meta?.users.find((x) => x.key === role);
    if (!ok || !u) return;
    signIn({ ...u, surname: clean });
    nav("/", { replace: true });
  };

  return (
    <div className="signin">
      <div className="signin-card rise">
        <Link to="/" aria-label="На главную" style={{ display: "inline-block" }}><Mark size={40} /></Link>
        <h1 style={{ marginTop: 22 }}>Вход сотрудника</h1>
        <p className="muted" style={{ marginTop: 8 }}>Укажите фамилию и должность — от неё зависит, какие записи вы сможете вносить.</p>
        {!meta ? (
          <Loading what="Подключаемся к серверу" />
        ) : (
          <form onSubmit={submit} noValidate>
            <label className="field">
              Фамилия
              <input className="input" autoFocus autoComplete="family-name" value={surname} maxLength={40}
                onChange={(e) => setSurname(e.target.value)} placeholder="Например, Ахметова"
                aria-invalid={touched && clean.length < 2} />
            </label>
            <div className="field" role="radiogroup" aria-label="Должность">
              <span style={{ fontSize: 13, fontWeight: 500, color: "var(--ink-2)" }}>Должность</span>
              <div className="roles">
                {meta.users.map((u) => (
                  <button type="button" key={u.key} role="radio" aria-checked={role === u.key} className="role" onClick={() => setRole(u.key)}>
                    <b>{u.role_label}</b>
                    <span>{u.duties}</span>
                  </button>
                ))}
              </div>
            </div>
            {touched && !ok && <p className="err-box" role="alert">{clean.length < 2 ? "Введите фамилию" : "Выберите должность"}</p>}
            <button className="btn primary lg" type="submit" style={{ justifyContent: "center" }}>Продолжить</button>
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
