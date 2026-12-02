import { useEffect, useMemo, useState } from "react";
import { Lock, RefreshCw, Unlock } from "lucide-react";
import { sfx } from "../../utils/sfx";

export default function AbsurdPinExhibit({ lang, onComplete, onMistake, onBorisSay }) {
  const targetDigits = useMemo(
    () => [
      3 + Math.floor(Math.random() * 6), // 3..8 (pump friendly)
      Math.floor(Math.random() * 10),
      1 + Math.floor(Math.random() * 8), // 1..8
      2 + Math.floor(Math.random() * 6), // 2..7
    ],
    []
  );

  // Digit 1: Leaky air pump
  const [pumpVal, setPumpVal] = useState(0);
  const [pumpLocked, setPumpLocked] = useState(false);

  // Digit 2: Slot reel
  const [reelVal, setReelVal] = useState(0);
  const [reelSpinning, setReelSpinning] = useState(true);

  // Digit 3: Inverted slider (raw slider 0..9 -> actual = 9 - raw)
  const [rawSlider, setRawSlider] = useState(9);

  // Digit 4: +1 button that swaps places with Reset trap
  const [counterVal, setCounterVal] = useState(0);
  const [swapped, setSwapped] = useState(false);

  // Leaky pump interval
  useEffect(() => {
    if (pumpLocked) return;
    const t = setInterval(() => {
      setPumpVal((v) => (v > 0 ? Math.max(0, v - 0.15) : 0));
    }, 260);
    return () => clearInterval(t);
  }, [pumpLocked]);

  // Slot reel interval
  useEffect(() => {
    if (!reelSpinning) return;
    const t = setInterval(() => {
      setReelVal((v) => (v + 1) % 10);
    }, 240);
    return () => clearInterval(t);
  }, [reelSpinning]);

  const d1 = Math.min(9, Math.round(pumpVal));
  const d2 = reelVal;
  const d3 = 9 - rawSlider;
  const d4 = counterVal;

  const currentCode = [d1, d2, d3, d4];
  const allMatched = currentCode.every((val, i) => val === targetDigits[i]);

  const handlePump = () => {
    if (pumpLocked) return;
    sfx.playPump();
    setPumpVal((v) => Math.min(9.4, v + 1.15));
  };

  const handleVerify = () => {
    if (allMatched) {
      sfx.playSuccess();
      onComplete();
    } else {
      sfx.playError();
      onMistake(
        lang === "ru"
          ? `Код ${currentCode.join("")} не совпадает со стикером ${targetDigits.join("")}!`
          : `Code ${currentCode.join("")} doesn't match sticky note ${targetDigits.join("")}!`
      );
    }
  };

  const renderCounterButtons = () => {
    const plusBtn = (
      <button
        key="plus"
        className="pin-btn-plus"
        onClick={() => {
          sfx.playClick();
          setCounterVal((v) => (v + 1) % 10);
          setSwapped((s) => !s);
        }}
      >
        +1
      </button>
    );

    const resetTrapBtn = (
      <button
        key="reset"
        className="pin-btn-trap"
        onClick={() => {
          sfx.playError();
          setCounterVal(0);
          setSwapped((s) => !s);
          onMistake(
            lang === "ru"
              ? "Ага! Кнопки поменялись местами, и ты нажал «СБРОС»!"
              : "Gotcha! The buttons swapped places and you hit RESET!"
          );
          onBorisSay(
            lang === "ru"
              ? "Классика! Меняем кнопки местами после каждого клика."
              : "Classic UX crime! Swapping buttons after every single click."
          );
        }}
      >
        {lang === "ru" ? "Сброс" : "Reset"}
      </button>
    );

    return swapped ? [resetTrapBtn, plusBtn] : [plusBtn, resetTrapBtn];
  };

  return (
    <div className="exhibit-card">
      <div className="sticky-note-row">
        <div className="sticky-note">
          <span>{lang === "ru" ? "SMS-КОД:" : "SMS CODE:"}</span>
          <strong>{targetDigits.join(" ")}</strong>
        </div>

        <div className="pin-preview-digits">
          {currentCode.map((digit, i) => (
            <div
              key={i}
              className={`pin-slot-box ${
                digit === targetDigits[i] ? "matched" : ""
              }`}
            >
              {digit}
            </div>
          ))}
        </div>
      </div>

      <div className="cursed-inputs-grid">
        {/* 1. Leaky Pump */}
        <div className="cursed-cell">
          <div className="cell-tag">
            #1 {lang === "ru" ? "Велонасос" : "Air Pump"}
          </div>
          <div className="pump-meter">
            <div
              className="pump-fill"
              style={{ height: `${(d1 / 9) * 100}%` }}
            />
            <span>{d1}</span>
          </div>
          <div className="cell-actions">
            <button
              className="mini-action-btn"
              onClick={handlePump}
              disabled={pumpLocked}
            >
              {lang === "ru" ? "💨 Качать!" : "💨 Pump!"}
            </button>
            <button
              className={`mini-lock-btn ${pumpLocked ? "locked" : ""}`}
              onClick={() => {
                sfx.playClick();
                setPumpLocked((l) => !l);
              }}
              title="Freeze pressure"
            >
              {pumpLocked ? <Lock size={14} /> : <Unlock size={14} />}
            </button>
          </div>
        </div>

        {/* 2. Slot Reel */}
        <div className="cursed-cell">
          <div className="cell-tag">
            #2 {lang === "ru" ? "Рулетка" : "Slot Reel"}
          </div>
          <div className={`reel-window ${reelSpinning ? "spinning" : ""}`}>
            {d2}
          </div>
          <button
            className="mini-action-btn"
            onClick={() => {
              sfx.playClick();
              setReelSpinning((s) => !s);
            }}
          >
            {reelSpinning ? (
              lang === "ru" ? (
                "⏹ СТОП"
              ) : (
                "⏹ STOP"
              )
            ) : (
              <>
                <RefreshCw size={13} /> {lang === "ru" ? "Крутить" : "Spin"}
              </>
            )}
          </button>
        </div>

        {/* 3. Inverted Slider */}
        <div className="cursed-cell">
          <div className="cell-tag">
            #3 {lang === "ru" ? "Наоборот" : "Inverted"}
          </div>
          <div className="big-digit-readout">{d3}</div>
          <input
            type="range"
            min="0"
            max="9"
            value={rawSlider}
            onChange={(e) => setRawSlider(Number(e.target.value))}
          />
          <div className="inverted-labels">
            <span>9</span>
            <span>←</span>
            <span>0</span>
          </div>
        </div>

        {/* 4. Swapping +1 / Reset */}
        <div className="cursed-cell">
          <div className="cell-tag">
            #4 {lang === "ru" ? "Подстава" : "Swap Trap"}
          </div>
          <div className="big-digit-readout">{d4}</div>
          <div className="swap-btn-row">{renderCounterButtons()}</div>
        </div>
      </div>

      <button
        className={`btn-verify-pin ${allMatched ? "ready" : ""}`}
        onClick={handleVerify}
      >
        {allMatched
          ? lang === "ru"
            ? "✅ Подтвердить код!"
            : "✅ Verify Code!"
          : lang === "ru"
          ? "Проверить код"
          : "Submit Code"}
      </button>
    </div>
  );
}
