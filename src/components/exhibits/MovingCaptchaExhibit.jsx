import { useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { sfx } from "../../utils/sfx";

const INITIAL_CELLS = [
  { id: 0, kind: "traffic", color: "red" },
  { id: 1, kind: "toaster", label: "🍞" },
  { id: 2, kind: "traffic", color: "yellow" },
  { id: 3, kind: "hydrant", label: "🧯" },
  { id: 4, kind: "traffic", color: "green" },
  { id: 5, kind: "toaster", label: "🤖" },
  { id: 6, kind: "traffic", color: "red" },
  { id: 7, kind: "hydrant", label: "🛸" },
  { id: 8, kind: "toaster", label: "🥐" },
];

const NEXT_COLOR = {
  red: "green",
  green: "yellow",
  yellow: "red",
};

export default function MovingCaptchaExhibit({ lang, onComplete, onMistake, onBorisSay }) {
  const [cells, setCells] = useState(INITIAL_CELLS);
  const [score, setScore] = useState(0);
  const [statusMsg, setStatusMsg] = useState("");

  // Cycle traffic light colors every 950ms
  useEffect(() => {
    const colorTimer = setInterval(() => {
      setCells((prev) =>
        prev.map((c) =>
          c.kind === "traffic" ? { ...c, color: NEXT_COLOR[c.color] } : c
        )
      );
    }, 950);

    // Shuffle positions every 2.4s to keep it chaotic yet very clickable
    const shuffleTimer = setInterval(() => {
      setCells((prev) => {
        const copy = [...prev];
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
      });
    }, 2400);

    return () => {
      clearInterval(colorTimer);
      clearInterval(shuffleTimer);
    };
  }, []);

  const handleCellClick = (cell) => {
    if (cell.kind === "traffic" && cell.color === "green") {
      const next = score + 1;
      setScore(next);
      sfx.playClick();
      setStatusMsg(
        lang === "ru"
          ? `✅ Отлично! Пойман зелёный (${next}/3)`
          : `✅ Nice catch! Green signal (${next}/3)`
      );
      // Turn that specific light red immediately so you can't double-tap the same cell
      setCells((prev) =>
        prev.map((c) => (c.id === cell.id ? { ...c, color: "red" } : c))
      );

      if (next >= 3) {
        sfx.playSuccess();
        onComplete();
      }
      return;
    }

    sfx.playError();
    setScore((s) => Math.max(0, s - 1));
    if (cell.kind === "traffic") {
      onMistake(
        lang === "ru"
          ? "Штраф! Это был не зелёный сигнал светофора!"
          : "Penalty! That traffic light wasn't GREEN!"
      );
      setStatusMsg(
        lang === "ru" ? "🚨 Проезд на запрещающий сигнал!" : "🚨 Red light violation!"
      );
    } else {
      onMistake(
        lang === "ru"
          ? "Осторожно! Вы нажали на подозрительный предмет вместо светофора!"
          : "Careful! That's a decoy, not a green traffic light!"
      );
      onBorisSay(
        lang === "ru"
          ? "Система заподозрила, что ты тостер. Срочно лови зелёный!"
          : "Security suspects you might be a smart toaster. Click GREEN lights only!"
      );
      setStatusMsg(
        lang === "ru" ? "🍞 Подозрение на тостер (-1 балл)" : "🍞 Toaster alert (-1 pt)"
      );
    }
  };

  return (
    <div className="exhibit-card">
      <div className="captcha-box">
        <div className="captcha-head">
          <div>
            <small>{lang === "ru" ? "ПРОВЕРКА ЧЕЛОВЕЧНОСТИ" : "HUMANITY CHECK"}</small>
            <h3>
              {lang === "ru"
                ? "Нажмите на ЗЕЛЁНЫЙ светофор 3 раза"
                : "Click GREEN traffic lights 3 times"}
            </h3>
          </div>
          <div className="captcha-score-pill">
            <ShieldCheck size={16} />
            <span>{score} / 3</span>
          </div>
        </div>

        <div className="captcha-grid">
          {cells.map((cell) => (
            <button
              key={cell.id}
              className={`captcha-tile ${
                cell.kind === "traffic" ? `light-${cell.color}` : "decoy"
              }`}
              onClick={() => handleCellClick(cell)}
            >
              {cell.kind === "traffic" ? (
                <div className="traffic-housing">
                  <span className={`bulb red ${cell.color === "red" ? "on" : ""}`} />
                  <span className={`bulb yellow ${cell.color === "yellow" ? "on" : ""}`} />
                  <span className={`bulb green ${cell.color === "green" ? "on" : ""}`} />
                </div>
              ) : (
                <span className="decoy-emoji">{cell.label}</span>
              )}
            </button>
          ))}
        </div>

        <div className="captcha-footer">
          <span>
            {statusMsg ||
              (lang === "ru"
                ? "Плитки перемешиваются каждые 2.4 секунды!"
                : "Tiles shuffle every 2.4 seconds!")}
          </span>
        </div>
      </div>
    </div>
  );
}
