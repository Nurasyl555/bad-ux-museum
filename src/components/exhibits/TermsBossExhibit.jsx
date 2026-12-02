import { useState } from "react";
import { Flame, Skull } from "lucide-react";
import { sfx } from "../../utils/sfx";

const CLAUSES = [
  {
    id: "c1",
    ru: "Пункт 1.04: Пользователь обязуется хвалить шрифт Comic Sans по четвергам.",
    en: "Clause 1.04: User agrees to compliment Comic Sans every Thursday.",
    boxLabelRu: "Обещаю хвалить Comic Sans",
    boxLabelEn: "I promise to praise Comic Sans",
  },
  {
    id: "c2",
    ru: "Пункт 4.20: Сайт имеет право показывать всплывающее окно внутри всплывающего окна.",
    en: "Clause 4.20: The app may open a popup inside another popup.",
    boxLabelRu: "Согласен на матрёшку из модалок",
    boxLabelEn: "Accept nested popup inception",
  },
  {
    id: "c3",
    ru: "Пункт 7.77: При нажатии «Назад» браузер случайным образом открывает таблицу Excel.",
    en: "Clause 7.77: Pressing Back may randomly launch a spreadsheet.",
    boxLabelRu: "Принимаю хаос навигации",
    boxLabelEn: "Accept navigation chaos",
  },
  {
    id: "c4",
    ru: "Пункт 13.37: Все кнопки отмены замаскированы под серый текст 9px.",
    en: "Clause 13.37: All cancel buttons are styled as 9px low-contrast grey text.",
    boxLabelRu: "Я прочитал микроскопический текст",
    boxLabelEn: "I read the microscopic text",
  },
  {
    id: "c5",
    ru: "Пункт 99.9: Вы подтверждаете, что не являетесь злобным ботом-дизайнером.",
    en: "Clause 99.9: You confirm you are not an evil dark-pattern designer.",
    boxLabelRu: "Клянусь клавиатурой",
    boxLabelEn: "Swear upon my keyboard",
  },
];

export default function TermsBossExhibit({ lang, onComplete, onMistake, onBorisSay }) {
  const [checked, setChecked] = useState({});

  const checkedCount = Object.values(checked).filter(Boolean).length;
  const bossHp = CLAUSES.length - checkedCount;
  const bossDefeated = bossHp === 0;

  const toggleClause = (id) => {
    sfx.playClick();
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      const remaining = CLAUSES.length - Object.values(next).filter(Boolean).length;
      if (remaining === 0) {
        onBorisSay(
          lang === "ru"
            ? "Юридический Дракон повержен! Но осторожно: среди 4 кнопок снизу только ОДНА настоящая!"
            : "The Legal Dragon is defeated! Careful: only ONE of the 4 buttons below is real!"
        );
      }
      return next;
    });
  };

  const finalButtons = [
    {
      id: "fake1",
      real: false,
      label: lang === "ru" ? "Завершить деградацию" : "Complete Degradation",
      errRu: "Это была кнопка деградации, а не регистрации!",
      errEn: "That said 'Complete Degradation', not Registration!",
    },
    {
      id: "fake2",
      real: false,
      label: lang === "ru" ? "Удалить аккаунт навсегда" : "Delete Account Forever",
      errRu: "Вы чуть не удалили аккаунт! Читайте внимательнее!",
      errEn: "Trap! That button deletes your account!",
    },
    {
      id: "real",
      real: true,
      label: lang === "ru" ? "Завершить регистрацию" : "Complete Registration",
    },
    {
      id: "fake3",
      real: false,
      label: lang === "ru" ? "Закрыть и начать сначала" : "Cancel & Restart All",
      errRu: "Ловушка! Это кнопка отмены!",
      errEn: "Trap! That's the Restart button!",
    },
  ];

  return (
    <div className="exhibit-card">
      <div className="boss-bar-panel">
        <div className="boss-identity">
          <span className="boss-emoji">{bossDefeated ? "💀" : "🐉"}</span>
          <div>
            <strong>
              {lang === "ru"
                ? "Юридический Дракон ООО «ГиперКорп»"
                : "Legal Dragon of HyperCorp LLC"}
            </strong>
            <small>
              {bossDefeated
                ? lang === "ru"
                  ? "Щит снят! Нажмите настоящую кнопку!"
                  : "Shield down! Click the ONE real button!"
                : lang === "ru"
                ? `Прочитай и отметь все пункты (${checkedCount}/5)`
                : `Check all 5 absurd clauses to break shield (${checkedCount}/5)`}
            </small>
          </div>
        </div>

        <div className="boss-hp-track">
          <div
            className="boss-hp-fill"
            style={{ width: `${(bossHp / CLAUSES.length) * 100}%` }}
          />
          <span>
            {bossDefeated ? <Skull size={14} /> : <Flame size={14} />} HP: {bossHp}/5
          </span>
        </div>
      </div>

      <div className="terms-scroll-box">
        {CLAUSES.map((cl) => (
          <div
            key={cl.id}
            className={`clause-item ${checked[cl.id] ? "checked" : ""}`}
          >
            <p>{lang === "ru" ? cl.ru : cl.en}</p>
            <label className="clause-check-label">
              <input
                type="checkbox"
                checked={!!checked[cl.id]}
                onChange={() => toggleClause(cl.id)}
              />
              <span>{lang === "ru" ? cl.boxLabelRu : cl.boxLabelEn}</span>
            </label>
          </div>
        ))}
      </div>

      <div className="boss-final-buttons">
        {finalButtons.map((btn) => (
          <button
            key={btn.id}
            disabled={!bossDefeated}
            className={`boss-submit-btn ${bossDefeated ? "unlocked" : "locked"}`}
            onClick={() => {
              if (btn.real) {
                sfx.playFanfare();
                onComplete();
              } else {
                sfx.playError();
                onMistake(lang === "ru" ? btn.errRu : btn.errEn);
              }
            }}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}
