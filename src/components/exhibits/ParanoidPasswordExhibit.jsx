import { useEffect, useState } from "react";
import { CheckCircle2, ShieldAlert, XCircle } from "lucide-react";
import { sfx } from "../../utils/sfx";

const SNACK_EMOJIS = ["🍕", "🐱", "🚀"];

export default function ParanoidPasswordExhibit({ lang, onComplete, onBorisSay }) {
  const [password, setPassword] = useState("Kbtu");
  const [hunger, setHunger] = useState(85);
  const [ateCount, setAteCount] = useState(0);

  // Vasily the Bug gets hungry over time and eats characters!
  useEffect(() => {
    const t = setInterval(() => {
      setHunger((h) => {
        if (h <= 6) {
          setPassword((prev) => {
            if (prev.length > 0) {
              sfx.playError();
              setAteCount((c) => c + 1);
              return prev.slice(0, -1);
            }
            return prev;
          });
          return 75;
        }
        return h - 5;
      });
    }, 650);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (ateCount === 1) {
      onBorisSay(
        lang === "ru"
          ? "Ням! Василий только что откусил символ от твоего пароля! Корми его капустой!"
          : "Chomp! Vasily just ate a character from your password! Feed him lettuce!"
      );
    }
  }, [ateCount, lang, onBorisSay]);

  const digitsSum = (password.match(/\d/g) || []).reduce(
    (sum, d) => sum + Number(d),
    0
  );

  const rules = [
    {
      id: "len",
      ok: password.length >= 6,
      text:
        lang === "ru"
          ? `Минимум 6 символов (сейчас: ${password.length})`
          : `At least 6 characters (current: ${password.length})`,
    },
    {
      id: "upper",
      ok: /[A-ZА-ЯЁ]/.test(password),
      text:
        lang === "ru"
          ? "Минимум 1 заглавная буква"
          : "At least 1 uppercase letter",
    },
    {
      id: "sum",
      ok: digitsSum === 21,
      text:
        lang === "ru"
          ? `Сумма всех цифр равна 21 (сейчас: ${digitsSum})`
          : `All digits must sum to 21 (current: ${digitsSum})`,
    },
    {
      id: "emoji",
      ok: SNACK_EMOJIS.some((em) => password.includes(em)),
      text:
        lang === "ru"
          ? "Содержит космический перекус или котика (🍕, 🐱 или 🚀)"
          : "Contains a cosmic snack or cat emoji (🍕, 🐱, or 🚀)",
    },
    {
      id: "vasily",
      ok: hunger >= 30,
      text:
        lang === "ru"
          ? `Баг Василий 🐛 сыт (> 30%), иначе он ест пароль!`
          : `Vasily the Bug 🐛 is fed (> 30%), or he eats your password!`,
    },
  ];

  const allOk = rules.every((r) => r.ok);

  const feedVasily = () => {
    sfx.playBoing();
    setHunger((h) => Math.min(100, h + 42));
  };

  return (
    <div className="exhibit-card">
      <div className="vasily-panel">
        <div className="vasily-avatar">
          <span className={hunger < 35 ? "shake-fast" : ""}>🐛</span>
          <div>
            <strong>
              {lang === "ru" ? "Баг Василий" : "Vasily the Bug"}
            </strong>
            <small>
              {hunger < 35
                ? lang === "ru"
                  ? "Срочно хочет есть буквы!"
                  : "About to eat your password!"
                : lang === "ru"
                ? `Сытость: ${hunger}%`
                : `Fullness: ${hunger}%`}
            </small>
          </div>
        </div>

        <div className="hunger-bar-wrap">
          <div
            className={`hunger-bar-fill ${hunger < 35 ? "danger" : ""}`}
            style={{ width: `${hunger}%` }}
          />
        </div>

        <button className="feed-btn" onClick={feedVasily}>
          {lang === "ru" ? "🥬 Покормить" : "🥬 Feed Lettuce"}
        </button>
      </div>

      <div className="pw-input-wrap">
        <input
          type="text"
          className="pw-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={
            lang === "ru"
              ? "Введите сверхнадёжный пароль..."
              : "Type your ultra-secure password..."
          }
        />
        <div className="emoji-helper-row">
          <span>{lang === "ru" ? "Быстрая вставка:" : "Quick insert:"}</span>
          {SNACK_EMOJIS.map((em) => (
            <button
              key={em}
              className="emoji-chip"
              onClick={() => {
                sfx.playClick();
                setPassword((p) => p + em);
              }}
            >
              {em}
            </button>
          ))}
          <button
            className="emoji-chip"
            onClick={() => {
              sfx.playClick();
              setPassword((p) => p + "777");
            }}
            title="Add 777 (sum = 21)"
          >
            +777
          </button>
        </div>
      </div>

      <ul className="rules-checklist">
        {rules.map((r) => (
          <li key={r.id} className={r.ok ? "rule-ok" : "rule-fail"}>
            {r.ok ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
            <span>{r.text}</span>
          </li>
        ))}
      </ul>

      <button
        className={`btn-verify-pin ${allOk ? "ready" : ""}`}
        disabled={!allOk}
        onClick={() => {
          sfx.playSuccess();
          onComplete();
        }}
      >
        <ShieldAlert size={17} />
        <span>
          {allOk
            ? lang === "ru"
              ? "Сохранить пароль и сбежать!"
              : "Lock Vault & Escape!"
            : lang === "ru"
            ? "Выполните все 5 правил"
            : "Satisfy all 5 rules first"}
        </span>
      </button>
    </div>
  );
}
