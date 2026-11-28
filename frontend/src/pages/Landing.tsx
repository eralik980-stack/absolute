import { useState } from "react";
import { Link } from "react-router-dom";
import { fmtDate } from "../api";
import { Logo } from "../components/ui";
import type { Meta } from "../components/ui";

const VISUAL = "/media/farm.webp";

/** Public front page: one headline, one picture, one way in. */
export default function Landing({ meta }: { meta: Meta | null }) {
  const [photo, setPhoto] = useState(true);
  return (
    <div className="land">
      <header className="land-top">
        <Logo />
        <Link to="/vhod" className="btn">Войти в систему</Link>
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
              <span className="tag big">
                <b>1261</b>
                <span className="tg-inzh">KZT160114935</span>
              </span>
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
