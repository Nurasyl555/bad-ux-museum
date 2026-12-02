import { useRef, useState } from "react";
import { Accessibility, Cookie, Snowflake, Sparkles } from "lucide-react";
import { sfx } from "../../utils/sfx";

export default function CookieChaosExhibit({ lang, onComplete, onMistake, onBorisSay }) {
  const arenaRef = useRef(null);
  const [dodges, setDodges] = useState(0);
  const [btnPos, setBtnPos] = useState({ x: 64, y: 66 });
  const [frozen, setFrozen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [popupMsg, setPopupMsg] = useState("");
  const [acceptScale, setAcceptScale] = useState(1);

  const tired = dodges >= 5;
  const canClickReject = frozen || tired;

  const dodgeButton = () => {
    if (canClickReject) return;
    sfx.playBoing();
    const nextDodges = dodges + 1;
    setDodges(nextDodges);
    setAcceptScale((s) => Math.min(1.22, s + 0.04));

    const nextX = 14 + Math.random() * 68;
    const nextY = 20 + Math.random() * 64;
    setBtnPos({ x: nextX, y: nextY });

    if (nextDodges >= 5) {
      onBorisSay(
        lang === "ru"
          ? "Кнопка выдохлась и больше не убегает! Жми её!"
          : "The button got exhausted and stopped running! Click it now!"
      );
      setPopupMsg(
        lang === "ru"
          ? "😵 Кнопка: «Ладно, я устала бегать... нажимай!»"
          : "😵 Button: 'Okay, I'm out of breath... click me!'"
      );
    } else {
      const quipsRu = [
        "Не так быстро! Кнопка в другом месте!",
        "Почти поймал! Попробуй ещё (или поищи шестерёнку внизу).",
        "Ой, она убежала! Наши маркетологи гордятся этим.",
        "Ещё чуть-чуть... кнопка уже запыхалась!",
      ];
      const quipsEn = [
        "Too slow! Try catching it!",
        "Almost! Or check that tiny Accessibility corner...",
        "Whoops, it dodged! Marketing says this boosts engagement.",
        "One more try... the button is getting tired!",
      ];
      const list = lang === "ru" ? quipsRu : quipsEn;
      setPopupMsg(list[(nextDodges - 1) % list.length]);
    }
  };

  const handleAcceptTrap = () => {
    sfx.playError();
    onMistake(
      lang === "ru"
        ? "Вы чуть не отдали душу 847 партнёрам! Нам нужно ОТКЛОНИТЬ куки."
        : "You almost sold your soul to 847 partners! You must REJECT cookies."
    );
    setPopupMsg(
      lang === "ru"
        ? "⚠️ Ошибка: поздравляем, теперь вам звонят 847 рекламных брокеров! Попробуйте «Отклонить»."
        : "⚠️ Trap triggered! 847 ad brokers just subscribed to your fridge. Find 'Reject'!"
    );
  };

  const handleRejectWin = () => {
    if (!canClickReject) {
      dodgeButton();
      return;
    }
    sfx.playSuccess();
    onComplete();
  };

  return (
    <div className="exhibit-card">
      <div className="cookie-arena" ref={arenaRef}>
        <div className="cookie-banner-head">
          <Cookie size={26} className="spin-slow" />
          <div>
            <h3>
              {lang === "ru"
                ? "Мы уважаем вашу приватность (нет)"
                : "We Respect Your Privacy (not really)"}
            </h3>
            <p>
              {lang === "ru"
                ? "Чтобы продолжить, откажитесь от 847 трекеров, 12 телепати-пикселей и умного тостера."
                : "To continue, reject 847 ad trackers, 12 telepathy pixels, and our smart toaster."}
            </p>
          </div>
        </div>

        <div className="cookie-center-stage">
          <button
            className="btn-cursed-accept"
            style={{ transform: `scale(${acceptScale})` }}
            onClick={handleAcceptTrap}
          >
            <Sparkles size={18} />
            <span>
              {lang === "ru"
                ? "ПРИНЯТЬ ВСЁ И ОТДАТЬ ДУШУ (Рекомендуется)"
                : "ACCEPT ALL & SURRENDER SOUL (Recommended)"}
            </span>
          </button>
        </div>

        {popupMsg && <div className="cookie-toast">{popupMsg}</div>}

        <button
          className={`btn-runaway-reject ${canClickReject ? "caught" : ""}`}
          style={{
            left: `${btnPos.x}%`,
            top: `${btnPos.y}%`,
          }}
          onMouseEnter={() => {
            if (!canClickReject) dodgeButton();
          }}
          onClick={handleRejectWin}
        >
          {tired
            ? lang === "ru"
              ? "😵 Ладно, жми (Отклонить)"
              : "😵 Fine, click me (Reject)"
            : frozen
            ? lang === "ru"
              ? "❄️ Заморожено: Отклонить"
              : "❄️ Frozen: Reject All"
            : lang === "ru"
            ? "Отклонить лишние"
            : "Reject Optional"}
        </button>

        {/* Sneaky Accessibility Freeze Shortcut */}
        <div className="a11y-corner">
          <button
            className="a11y-toggle-btn"
            onClick={() => {
              sfx.playClick();
              setA11yOpen((o) => !o);
            }}
          >
            <Accessibility size={14} />
            <span>{lang === "ru" ? "Доступность" : "Accessibility"}</span>
          </button>

          {a11yOpen && (
            <div className="a11y-popover">
              <label className="freeze-label">
                <input
                  type="checkbox"
                  checked={frozen}
                  onChange={(e) => {
                    sfx.playClick();
                    setFrozen(e.target.checked);
                    if (e.target.checked) {
                      onBorisSay(
                        lang === "ru"
                          ? "Умно! Вы нашли секретный тумблер заморозки анимаций!"
                          : "Smart! You discovered the hidden Reduce Motion freeze switch!"
                      );
                    }
                  }}
                />
                <Snowflake size={14} />
                <span>
                  {lang === "ru" ? "Заморозить бег кнопок" : "Freeze Runaway UI"}
                </span>
              </label>
            </div>
          )}
        </div>
      </div>

      <div className="dodge-meter">
        {lang === "ru"
          ? `Попыток поймать кнопку: ${dodges} / 5 (или включи заморозку в углу)`
          : `Button chase count: ${dodges} / 5 (or enable Freeze in bottom-left)`}
      </div>
    </div>
  );
}
