import { useState } from "react";
import { Link } from "react-router-dom";
import { fmtDate } from "../api";
import { Logo, LookSwitch, TAG_PATH } from "../components/ui";
import type { Meta } from "../components/ui";

const VISUAL = `${import.meta.env.BASE_URL}media/farm.webp`;

/** Public front page: one headline, one picture, one way in. */
export default function Landing({ meta }: { meta: Meta | null }) {
  const [photo, setPhoto] = useState(true);
  return (
    <div className="land">
      <header className="land-top">
        <Logo />
        <div className="row" style={{ gap: 10 }}>
          <LookSwitch />
          <Link to="/vhod" className="btn">Войти в систему</Link>
        </div>
      </header>

      <main className="land-hero">
        <div>
          <h1 className="rise">Вся история животного в одном паспорте</h1>
          <p className="land-lead rise d1">
            Рождение, родословная, осеменения, отёлы, удои, лечение и прививки — из девяти журналов комплекса
            в одну карточку. Найти корову можно по кличке, инвентарному номеру или ИНЖ с бирки.
          </p>
          <div className="land-cta rise d2">
            <Link to="/vhod" className="btn primary lg">Войти</Link>
            <span className="faint">Для сотрудников комплекса</span>
          </div>
          <div className="land-facts rise d3">
            <div><b>Каждая запись с источником</b>журнал и строка, откуда она взята</div>
            <div><b>Номера не путаются</b>история привязана к ИНЖ, а не к ошейнику</div>
          </div>
        </div>

        <div className="land-visual rise d1" aria-hidden={!photo}>
          {photo ? (
            <img src={VISUAL} alt="Молочный комплекс" onError={() => setPhoto(false)} />
          ) : (
            <div className="hang">
              <span className="cord" />
              <svg className="big" viewBox="0 0 68 86" role="img" aria-label="Ушная бирка KZT160114935">
                <path d={TAG_PATH} style={{ fill: "var(--accent)" }} fillRule="evenodd" />
                <g fontFamily="Unbounded Variable, system-ui, sans-serif" style={{ fill: "var(--accent-ink)" }} textAnchor="middle">
                  <text x="34" y="44" fontSize="4.6" fontWeight="600">KZ</text>
                  <text x="34" y="62" fontSize="13.5" fontWeight="700">14935</text>
                  <text x="34" y="72" fontSize="4.3" fontWeight="500">KZT160114935</text>
                </g>
              </svg>
              <span className="floor" />
            </div>
          )}
        </div>
      </main>

      <footer className="land-foot">
        <span>BoviID · цифровой паспорт КРС · ТОО «Якорь-СК», Северо-Казахстанская область</span>
        {meta && <span>Демо на данных комплекса по {fmtDate(meta.as_of)}</span>}
      </footer>
    </div>
  );
}
