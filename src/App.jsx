import { useCallback, useEffect, useState } from "react";
import {
  Award,
  CheckCircle,
  Clock,
  Flame,
  Globe,
  HeartPulse,
  Map,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { EXHIBIT_META, UI_TEXT } from "./data/translations";
import { sfx } from "./utils/sfx";
import CookieChaosExhibit from "./components/exhibits/CookieChaosExhibit";
import SlingshotSliderExhibit from "./components/exhibits/SlingshotSliderExhibit";
import AbsurdPinExhibit from "./components/exhibits/AbsurdPinExhibit";
import ParanoidPasswordExhibit from "./components/exhibits/ParanoidPasswordExhibit";
import MovingCaptchaExhibit from "./components/exhibits/MovingCaptchaExhibit";
import TermsBossExhibit from "./components/exhibits/TermsBossExhibit";

export default function App() {
  const [lang, setLang] = useState("ru");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [completedIds, setCompletedIds] = useState([]);
  const [rageClicks, setRageClicks] = useState(0);
  const [sanity, setSanity] = useState(100);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [isVictory, setIsVictory] = useState(false);
  const [muted, setMuted] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [borisMsg, setBorisMsg] = useState(EXHIBIT_META[0].ru.borisIntro);
  const [heroName, setHeroName] = useState("");
  const [runSeed, setRunSeed] = useState(0);

  const t = UI_TEXT[lang];
  const currentMeta = EXHIBIT_META[currentIdx];

  useEffect(() => {
    if (isVictory) return;
    const timer = setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isVictory]);

  useEffect(() => {
    setBorisMsg(EXHIBIT_META[currentIdx][lang].borisIntro);
  }, [currentIdx, lang]);

  const handleMistake = useCallback(
    (customMsg) => {
      setRageClicks((r) => r + 1);
      setSanity((s) => Math.max(5, s - 8));
      const quips = UI_TEXT[lang].rageQuips;
      setBorisMsg(customMsg || quips[Math.floor(Math.random() * quips.length)]);
    },
    [lang]
  );

  const handleCompleteExhibit = useCallback(() => {
    const id = EXHIBIT_META[currentIdx].id;
    setCompletedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));

    if (currentIdx + 1 >= EXHIBIT_META.length) {
      setIsVictory(true);
    } else {
      setCurrentIdx((idx) => idx + 1);
    }
  }, [currentIdx]);

  const handleRestart = () => {
    sfx.playClick();
    setCurrentIdx(0);
    setCompletedIds([]);
    setRageClicks(0);
    setSanity(100);
    setElapsedSec(0);
    setIsVictory(false);
    setRunSeed((n) => n + 1);
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    sfx.setMuted(next);
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const getRank = () => {
    if (sanity >= 85 && rageClicks <= 2) {
      return lang === "ru" ? "🧘 Будда от Фронтенда" : "🧘 Frontend Zen Master";
    }
    if (sanity >= 55) {
      return lang === "ru" ? "🛡️ Закалённый QA-Инженер" : "🛡️ Battle-Hardened QA";
    }
    return lang === "ru" ? "🔥 Выживший после дедлайна" : "🔥 Deadline Survivor";
  };

  return (
    <div className="museum-app">
      {/* Top Museum HUD */}
      <header className="museum-header">
        <div className="brand-block">
          <div className="brand-badge">🚧</div>
          <div>
            <h1>{t.brandTitle}</h1>
            <p>{t.brandSub}</p>
          </div>
        </div>

        <div className="hud-stats">
          <div className="stat-chip">
            <Clock size={15} />
            <span>{formatTime(elapsedSec)}</span>
          </div>
          <div className="stat-chip rage">
            <Flame size={15} />
            <span>
              {t.rageClicks}: {rageClicks}
            </span>
          </div>
          <div className="stat-chip sanity">
            <HeartPulse size={15} />
            <span>
              {t.sanity}: {sanity}%
            </span>
          </div>

          <div className="gallery-dropdown-wrap">
            <button
              className="hud-btn"
              onClick={() => {
                sfx.playClick();
                setGalleryOpen((o) => !o);
              }}
            >
              <Map size={15} />
              <span>{t.gallery}</span>
            </button>

            {galleryOpen && (
              <div className="gallery-menu">
                {EXHIBIT_META.map((ex, idx) => (
                  <button
                    key={ex.id}
                    className={`gallery-item ${idx === currentIdx && !isVictory ? "active" : ""}`}
                    onClick={() => {
                      sfx.playClick();
                      setIsVictory(false);
                      setCurrentIdx(idx);
                      setGalleryOpen(false);
                    }}
                  >
                    <span>
                      {idx + 1}. {ex[lang].title}
                    </span>
                    {completedIds.includes(ex.id) && (
                      <CheckCircle size={14} className="done-icon" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button className="hud-btn" onClick={toggleMute} title="Audio SFX">
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>

          <button
            className="hud-btn lang-btn"
            onClick={() => {
              sfx.playClick();
              setLang((l) => (l === "ru" ? "en" : "ru"));
            }}
          >
            <Globe size={15} />
            <span>{lang.toUpperCase()}</span>
          </button>
        </div>
      </header>

      {/* Progress Stepper */}
      {!isVictory && (
        <div className="progress-strip">
          {EXHIBIT_META.map((ex, idx) => {
            const done = completedIds.includes(ex.id);
            const active = idx === currentIdx;
            return (
              <button
                key={ex.id}
                className={`step-pill ${active ? "active" : ""} ${done ? "done" : ""}`}
                onClick={() => {
                  sfx.playClick();
                  setCurrentIdx(idx);
                }}
              >
                <span>0{idx + 1}</span>
                <small>{ex[lang].title}</small>
              </button>
            );
          })}
        </div>
      )}

      {/* Main Stage */}
      <main className="museum-stage">
        {isVictory ? (
          <section className="victory-certificate">
            <div className="cert-ribbon">
              <Award size={20} />
              <span>{t.victoryBadge}</span>
            </div>
            <h2>{t.victoryTitle}</h2>
            <p className="cert-desc">{t.victoryDesc}</p>

            <div className="cert-name-box">
              <label>{t.playerLabel}</label>
              <input
                type="text"
                value={heroName}
                onChange={(e) => setHeroName(e.target.value)}
                placeholder={t.defaultHero}
              />
              <div className="cert-signature">
                {heroName.trim() || t.defaultHero}
              </div>
            </div>

            <div className="cert-metrics">
              <div>
                <small>{t.timeSpent}</small>
                <strong>{formatTime(elapsedSec)}</strong>
              </div>
              <div>
                <small>{t.totalRage}</small>
                <strong>{rageClicks}</strong>
              </div>
              <div>
                <small>{t.finalSanity}</small>
                <strong>{sanity}%</strong>
              </div>
              <div>
                <small>{t.rankLabel}</small>
                <strong>{getRank()}</strong>
              </div>
            </div>

            <button className="btn-replay" onClick={handleRestart}>
              <RotateCcw size={17} />
              <span>{t.playAgain}</span>
            </button>
          </section>
        ) : (
          <>
            <div className="exhibit-header-card">
              <span className="exhibit-code">{currentMeta.code}</span>
              <h2>{currentMeta[lang].title}</h2>
              <p>{currentMeta[lang].subtitle}</p>
            </div>

            {/* Active Exhibit Mini-Game */}
            <div key={`${currentMeta.id}-${runSeed}`} className="exhibit-wrapper">
              {currentMeta.id === "cookies" && (
                <CookieChaosExhibit
                  lang={lang}
                  onComplete={handleCompleteExhibit}
                  onMistake={handleMistake}
                  onBorisSay={setBorisMsg}
                />
              )}
              {currentMeta.id === "volume" && (
                <SlingshotSliderExhibit
                  lang={lang}
                  onComplete={handleCompleteExhibit}
                  onBorisSay={setBorisMsg}
                />
              )}
              {currentMeta.id === "pin" && (
                <AbsurdPinExhibit
                  lang={lang}
                  onComplete={handleCompleteExhibit}
                  onMistake={handleMistake}
                  onBorisSay={setBorisMsg}
                />
              )}
              {currentMeta.id === "password" && (
                <ParanoidPasswordExhibit
                  lang={lang}
                  onComplete={handleCompleteExhibit}
                  onBorisSay={setBorisMsg}
                />
              )}
              {currentMeta.id === "captcha" && (
                <MovingCaptchaExhibit
                  lang={lang}
                  onComplete={handleCompleteExhibit}
                  onMistake={handleMistake}
                  onBorisSay={setBorisMsg}
                />
              )}
              {currentMeta.id === "boss" && (
                <TermsBossExhibit
                  lang={lang}
                  onComplete={handleCompleteExhibit}
                  onMistake={handleMistake}
                  onBorisSay={setBorisMsg}
                />
              )}
            </div>

            {/* Sarcastic Assistant Boris + Hint */}
            <div className="boris-dock">
              <div className="boris-avatar">📎</div>
              <div className="boris-bubble">
                <strong>{t.borisName}:</strong> {borisMsg}
                <div className="boris-hint">{currentMeta[lang].hint}</div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
