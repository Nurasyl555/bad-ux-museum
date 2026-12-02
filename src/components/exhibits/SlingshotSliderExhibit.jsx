import { useEffect, useRef, useState } from "react";
import { RotateCcw, RotateCw, Volume2 } from "lucide-react";
import { sfx } from "../../utils/sfx";

export default function SlingshotSliderExhibit({ lang, onComplete, onBorisSay }) {
  const [angle, setAngle] = useState(-10); // degrees -22..+22
  const [pos, setPos] = useState(14); // 0..100 %
  const [holdSec, setHoldSec] = useState(0);
  const completedRef = useRef(false);
  const simRef = useRef({ pos: 14, vel: 0, angle: -10, holdMs: 0 });

  useEffect(() => {
    simRef.current.angle = angle;
  }, [angle]);

  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const step = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const sim = simRef.current;

      // Gravity along tilted track
      const rad = (sim.angle * Math.PI) / 180;
      const accel = Math.sin(rad) * 145;
      sim.vel = (sim.vel + accel * dt) * 0.985;
      sim.pos += sim.vel * dt;

      if (sim.pos <= 2) {
        sim.pos = 2;
        sim.vel = Math.abs(sim.vel) * 0.52;
      } else if (sim.pos >= 98) {
        sim.pos = 98;
        sim.vel = -Math.abs(sim.vel) * 0.52;
      }

      if (sim.pos >= 48 && sim.pos <= 52) {
        sim.holdMs += dt * 1000;
      } else {
        sim.holdMs = Math.max(0, sim.holdMs - dt * 1600);
      }

      setPos(sim.pos);
      setHoldSec(Math.min(1.5, sim.holdMs / 1000));

      if (sim.holdMs >= 1500 && !completedRef.current) {
        completedRef.current = true;
        sfx.playSuccess();
        onComplete();
        return;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const roundedVol = Math.round(pos);
  const inSweetSpot = pos >= 48 && pos <= 52;

  const nudgeAngle = (delta) => {
    sfx.playClick();
    setAngle((a) => Math.max(-22, Math.min(22, a + delta)));
  };

  return (
    <div className="exhibit-card">
      <div className="volume-readout-row">
        <div className={`volume-badge ${inSweetSpot ? "sweet" : ""}`}>
          <Volume2 size={24} />
          <span>{roundedVol}%</span>
        </div>
        <div className="hold-progress-wrap">
          <div className="hold-label">
            {lang === "ru"
              ? `Удержание в зоне 48–52%: ${holdSec.toFixed(1)}s / 1.5s`
              : `Hold inside 48–52%: ${holdSec.toFixed(1)}s / 1.5s`}
          </div>
          <div className="hold-bar-bg">
            <div
              className="hold-bar-fill"
              style={{ width: `${(holdSec / 1.5) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Physics Tilting Seesaw */}
      <div className="seesaw-stage">
        <div
          className="seesaw-beam"
          style={{ transform: `rotate(${angle}deg)` }}
        >
          <div className="sweet-zone-marker">
            <span>50%</span>
          </div>
          <div
            className={`seesaw-marble ${inSweetSpot ? "glowing" : ""}`}
            style={{ left: `${pos}%` }}
          />
        </div>
        <div className="seesaw-pivot" />
      </div>

      <div className="tilt-controls">
        <button className="tilt-btn" onClick={() => nudgeAngle(-4)}>
          <RotateCcw size={16} />
          <span>{lang === "ru" ? "Наклон влево" : "Tilt Left"}</span>
        </button>

        <div className="tilt-slider-box">
          <label>
            {lang === "ru" ? `Угол балки: ${angle}°` : `Beam Tilt: ${angle}°`}
          </label>
          <input
            type="range"
            min="-22"
            max="22"
            value={angle}
            onChange={(e) => {
              const v = Number(e.target.value);
              setAngle(v);
              if (v === 0 && Math.abs(pos - 50) > 15) {
                onBorisSay(
                  lang === "ru"
                    ? "Ровно 0°, но шарик остановился не там! Наклони чуть-чуть к центру."
                    : "0° flat, but the marble isn't centered yet! Tilt gently toward 50%."
                );
              }
            }}
          />
          <button
            className="level-zero-btn"
            onClick={() => {
              sfx.playClick();
              setAngle(0);
            }}
          >
            {lang === "ru" ? "Выровнять (0°)" : "Flatten (0°)"}
          </button>
        </div>

        <button className="tilt-btn" onClick={() => nudgeAngle(4)}>
          <span>{lang === "ru" ? "Наклон вправо" : "Tilt Right"}</span>
          <RotateCw size={16} />
        </button>
      </div>
    </div>
  );
}
