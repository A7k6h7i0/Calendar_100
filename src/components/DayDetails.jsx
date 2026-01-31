import { translateText } from "../translations";

export default function DayDetails({ day, language, translations }) {
  if (!day) {
    return (
      <div 
        className="text-center p-6 rounded-2xl"
        style={{
          background: "linear-gradient(135deg, rgba(80, 20, 10, 0.95) 0%, rgba(120, 30, 15, 0.9) 100%)",
          border: "3px solid rgba(255, 140, 50, 0.7)",
          boxShadow: `
            0 0 30px rgba(255, 140, 50, 0.6),
            0 0 60px rgba(255, 100, 30, 0.4),
            inset 0 0 20px rgba(255, 140, 50, 0.15)
          `,
          color: "rgba(255, 220, 150, 0.6)",
        }}
      >
        {translations.selectDate}
      </div>
    );
  }

  const parseDate = (dateStr) => {
    const [d, m, y] = dateStr.split("/");
    return new Date(y, m - 1, d);
  };

  const dateObj = parseDate(day.date);

  const getLocalizedDate = () => {
    const dayNum = dateObj.getDate();
    const monthName = translations.months[dateObj.getMonth()];
    const year = dateObj.getFullYear();
    const weekday = translations[day.Weekday] || day.Weekday;
    return { dayNum, monthName, year, weekday };
  };

  const { dayNum, monthName, year, weekday } = getLocalizedDate();
  const prettyDate = `${weekday}, ${dayNum} ${monthName} ${year}`;

  const v = (key) => (day?.[key] ? translateText(day[key], translations) : "-");

  const vPaksha = v("Paksha");
  const vTithi = v("Tithi");
  const vNakshatra = v("Nakshatra");
  const vYoga = v("Yoga");

  const vSunrise = v("Sunrise");
  const vSunset = v("Sunset");
  const vMoonrise = v("Moonrise");
  const vMoonset = v("Moonset");

  const vAbhijit = v("Abhijit");
  const vRahu = v("Rahu Kalam");
  const vYamaganda = v("Yamaganda");
  const vGulikai = v("Gulikai Kalam");
  const vDur = v("Dur Muhurtam");

  const hasFestival = day.Festivals && day.Festivals.length > 0;

  return (
    <div 
      className="relative rounded-3xl overflow-hidden backdrop-blur-sm"
      style={{
        background: "linear-gradient(135deg, rgba(80, 20, 10, 0.98) 0%, rgba(100, 25, 12, 0.95) 50%, rgba(120, 30, 15, 0.92) 100%)",
        border: "3px solid rgba(255, 140, 50, 0.8)",
        boxShadow: `
          0 0 35px rgba(255, 140, 50, 0.8),
          0 0 70px rgba(255, 100, 30, 0.6),
          0 0 105px rgba(255, 80, 20, 0.4),
          inset 0 0 30px rgba(255, 140, 50, 0.2)
        `,
      }}
    >
      {/* Particle overlay inside panel */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `
            radial-gradient(1px 1px at 15% 25%, rgba(255, 200, 100, 0.8), transparent),
            radial-gradient(1px 1px at 45% 35%, rgba(255, 180, 80, 0.7), transparent),
            radial-gradient(1px 1px at 75% 15%, rgba(255, 200, 100, 0.8), transparent),
            radial-gradient(1px 1px at 25% 65%, rgba(255, 180, 80, 0.7), transparent),
            radial-gradient(1px 1px at 85% 75%, rgba(255, 200, 100, 0.8), transparent),
            radial-gradient(1px 1px at 55% 85%, rgba(255, 180, 80, 0.7), transparent),
            radial-gradient(1px 1px at 10% 50%, rgba(255, 200, 100, 0.6), transparent),
            radial-gradient(1px 1px at 90% 40%, rgba(255, 180, 80, 0.7), transparent)
          `,
          backgroundSize: "100% 100%",
        }}
      />

      <div className="relative z-10 p-4 sm:p-5">
        {/* HEADER: "📖 Day Details" with red dot */}
        <div 
          className="flex items-center justify-between mb-3 pb-3"
          style={{
            borderBottom: "2px solid rgba(255, 140, 50, 0.4)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <span className="text-2xl sm:text-3xl">📖</span>
            <h2 
              className="text-xl sm:text-2xl font-black tracking-tight"
              style={{
                color: "#FFE4B5",
                textShadow: "0 2px 8px rgba(0, 0, 0, 0.6), 0 0 20px rgba(255, 140, 50, 0.4)",
              }}
            >
              {translations.dayDetails || "Day Details"}
            </h2>
          </div>
          <div 
            className="h-3 w-3 rounded-full animate-pulse"
            style={{
              background: "#FF4444",
              boxShadow: "0 0 20px rgba(255, 68, 68, 0.9)",
            }}
          />
        </div>

        {/* MAIN DATE CARD - GLASS EFFECT WITH RICH COLORS */}
        <div 
          className="rounded-2xl p-4 sm:p-5 mb-4 backdrop-blur-sm"
          style={{
            background: "linear-gradient(135deg, rgba(100, 30, 15, 0.95) 0%, rgba(120, 35, 18, 0.9) 100%)",
            border: "3px solid rgba(255, 140, 50, 0.7)",
            boxShadow: `
              0 0 25px rgba(255, 140, 50, 0.7),
              0 0 50px rgba(255, 100, 30, 0.5),
              inset 0 0 20px rgba(255, 140, 50, 0.15)
            `,
          }}
        >
          {/* Date icon + WEEKDAY + Date info */}
          <div className="flex items-start gap-3 mb-3">
            {/* Calendar Icon Box - GLASS EFFECT */}
            <div
              className="h-14 w-14 sm:h-16 sm:w-16 rounded-xl flex items-center justify-center flex-shrink-0 backdrop-blur-sm"
              style={{
                background: "linear-gradient(135deg, rgba(255, 180, 70, 0.3) 0%, rgba(180, 130, 50, 0.4) 100%)",
                border: "2.5px solid rgba(255, 140, 50, 0.8)",
                boxShadow: `
                  0 0 20px rgba(255, 140, 50, 0.8),
                  0 0 40px rgba(255, 100, 30, 0.6),
                  inset 0 0 15px rgba(255, 200, 100, 0.3)
                `,
              }}
            >
              <span 
                className="text-3xl sm:text-4xl font-black"
                style={{
                  color: "#FFE4B5",
                  textShadow: "0 2px 8px rgba(0, 0, 0, 0.6), 0 0 15px rgba(255, 215, 0, 0.6)",
                }}
              >
                {dayNum}
              </span>
            </div>

            {/* Date Text Info */}
            <div className="flex-1 min-w-0">
              <div 
                className="text-xs sm:text-sm font-bold uppercase tracking-wider mb-1"
                style={{
                  color: "#D4AF37",
                }}
              >
                {translations.weekday || "WEEKDAY"}
              </div>
              <div 
                className="text-xl sm:text-2xl font-black"
                style={{
                  color: "#FFE4B5",
                  textShadow: "0 2px 6px rgba(0, 0, 0, 0.5)",
                }}
              >
                {monthName} {year}
              </div>
            </div>
          </div>

          {/* Full Date String */}
          <div 
            className="text-sm sm:text-base font-bold mb-3"
            style={{
              color: "#D4AF37",
            }}
          >
            {prettyDate}
          </div>

          {/* Festival or "No festival listed" */}
          {hasFestival ? (
            <div 
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-bold mb-3 backdrop-blur-sm"
              style={{
                background: "rgba(255, 100, 50, 0.3)",
                border: "2px solid rgba(255, 100, 50, 0.6)",
                color: "#FFE4B5",
                boxShadow: "0 0 15px rgba(255, 100, 50, 0.5), inset 0 0 10px rgba(255, 140, 50, 0.2)",
              }}
            >
              <span 
                className="h-2 w-2 rounded-full animate-pulse"
                style={{
                  background: "#FF4444",
                  boxShadow: "0 0 10px rgba(255, 68, 68, 0.8)",
                }}
              />
              {day.Festivals.join(", ")}
            </div>
          ) : (
            <div 
              className="text-xs sm:text-sm mb-3"
              style={{
                color: "rgba(212, 175, 55, 0.6)",
              }}
            >
              {translations.noFestivalListed || "No festival listed."}
            </div>
          )}

          {/* Shukla Paksha Button - GLASS EFFECT */}
          {vPaksha !== "-" && (
            <button
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all hover:scale-105 backdrop-blur-sm"
              style={{
                background: "linear-gradient(135deg, rgba(180, 130, 50, 0.5) 0%, rgba(140, 100, 40, 0.6) 100%)",
                border: "2.5px solid rgba(255, 140, 50, 0.7)",
                color: "#FFE4B5",
                boxShadow: `
                  0 0 20px rgba(255, 140, 50, 0.6),
                  0 0 40px rgba(255, 100, 30, 0.4),
                  inset 0 0 15px rgba(255, 200, 100, 0.2)
                `,
              }}
            >
              <span style={{ color: "#D4AF37" }}>◐</span>
              {vPaksha}
            </button>
          )}
        </div>

        {/* SCROLLABLE CONTENT AREA */}
        <div 
          className="space-y-3 max-h-[calc(100vh-420px)] sm:max-h-[calc(100vh-380px)] overflow-y-auto pr-2"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "rgba(255, 140, 50, 0.6) rgba(100, 30, 15, 0.3)",
          }}
        >
          {/* Panchang Elements */}
          <SectionCard title={translations.panchangElements || "Panchang Elements"} icon="✦">
            <InfoRow label={translations.tithi || "Tithi"} value={vTithi} />
            <InfoRow label={translations.nakshatra || "Nakshatra"} value={vNakshatra} />
            <InfoRow label={translations.yoga || "Yoga"} value={vYoga} />
          </SectionCard>

          {/* Sun/Moon Timings */}
          <SectionCard title={translations.sunMoonTimings || "Sun & Moon Timings"} icon="☀">
            <div className="grid grid-cols-2 gap-2">
              <TimeBox label={translations.sunrise || "Sunrise"} value={vSunrise} />
              <TimeBox label={translations.sunset || "Sunset"} value={vSunset} />
              <TimeBox label={translations.moonrise || "Moonrise"} value={vMoonrise} />
              <TimeBox label={translations.moonset || "Moonset"} value={vMoonset} />
            </div>
          </SectionCard>

          {/* Muhurta Timings */}
          <SectionCard title={translations.muhurtaTimings || "Muhurta Timings"} icon="⏰">
            <AuspiciousBox label={translations.abhijitAuspicious || "Abhijit (Auspicious)"} value={vAbhijit} />
            <DangerBox label={translations.rahuKalam || "Rahu Kalam"} value={vRahu} />
            <DangerBox label={translations.yamaganda || "Yamaganda"} value={vYamaganda} />
            <DangerBox label={translations.gulikaiKalam || "Gulikai Kalam"} value={vGulikai} />
            <DangerBox label={translations.durMuhurtam || "Dur Muhurtam"} value={vDur} />
          </SectionCard>
        </div>
      </div>

      {/* Custom scrollbar styles */}
      <style>{`
        div::-webkit-scrollbar {
          width: 6px;
        }
        div::-webkit-scrollbar-track {
          background: rgba(100, 30, 15, 0.3);
          border-radius: 10px;
        }
        div::-webkit-scrollbar-thumb {
          background: rgba(255, 140, 50, 0.6);
          border-radius: 10px;
        }
        div::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 140, 50, 0.8);
        }
      `}</style>
    </div>
  );
}

// ========== COMPONENT HELPERS ==========

function SectionCard({ title, icon, children }) {
  return (
    <div 
      className="rounded-xl p-3 backdrop-blur-sm"
      style={{
        background: "linear-gradient(135deg, rgba(120, 35, 18, 0.7) 0%, rgba(100, 30, 15, 0.75) 100%)",
        border: "2px solid rgba(255, 140, 50, 0.5)",
        boxShadow: "0 0 20px rgba(255, 140, 50, 0.4), inset 0 0 15px rgba(255, 140, 50, 0.1)",
      }}
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{icon}</span>
        <h3 
          className="text-xs sm:text-sm font-bold uppercase tracking-wide"
          style={{
            color: "#FFE4B5",
          }}
        >
          {title}
        </h3>
      </div>
      <div className="space-y-2">
        {children}
      </div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div 
      className="rounded-lg p-2.5 backdrop-blur-sm"
      style={{
        background: "rgba(140, 100, 40, 0.35)",
        border: "1.5px solid rgba(255, 140, 50, 0.4)",
      }}
    >
      <div 
        className="text-xs uppercase tracking-wide mb-1 font-semibold"
        style={{
          color: "#D4AF37",
        }}
      >
        {label}
      </div>
      <div 
        className="text-sm font-bold"
        style={{
          color: "#FFE4B5",
        }}
      >
        {value}
      </div>
    </div>
  );
}

function TimeBox({ label, value }) {
  return (
    <div 
      className="rounded-lg p-2.5 backdrop-blur-sm"
      style={{
        background: "rgba(180, 130, 50, 0.3)",
        border: "1.5px solid rgba(255, 140, 50, 0.4)",
      }}
    >
      <div 
        className="text-xs uppercase tracking-wide mb-1 font-semibold"
        style={{
          color: "#D4AF37",
        }}
      >
        {label}
      </div>
      <div 
        className="text-xs sm:text-sm font-bold"
        style={{
          color: "#FFE4B5",
        }}
      >
        {value}
      </div>
    </div>
  );
}

function AuspiciousBox({ label, value }) {
  return (
    <div 
      className="rounded-lg p-2.5 mb-2 backdrop-blur-sm"
      style={{
        background: "rgba(180, 150, 50, 0.35)",
        border: "2px solid rgba(255, 200, 80, 0.5)",
        boxShadow: "0 0 15px rgba(255, 200, 80, 0.3)",
      }}
    >
      <div className="flex items-center gap-2 mb-1">
        <span style={{ color: "#FFD700" }}>✦</span>
        <div 
          className="text-xs uppercase tracking-wide font-semibold"
          style={{
            color: "#D4AF37",
          }}
        >
          {label}
        </div>
      </div>
      <div 
        className="text-sm font-bold"
        style={{
          color: "#FFE4B5",
        }}
      >
        {value}
      </div>
    </div>
  );
}

function DangerBox({ label, value }) {
  return (
    <div 
      className="rounded-lg p-2.5 mb-2 backdrop-blur-sm"
      style={{
        background: "rgba(200, 80, 50, 0.3)",
        border: "2px solid rgba(255, 100, 60, 0.5)",
      }}
    >
      <div className="flex items-center gap-2 mb-1">
        <span 
          className="font-black text-sm"
          style={{ color: "#FF6B4A" }}
        >
          !
        </span>
        <div 
          className="text-xs uppercase tracking-wide font-semibold"
          style={{
            color: "#FFB499",
          }}
        >
          {label}
        </div>
      </div>
      <div 
        className="text-sm font-bold"
        style={{
          color: "#FFE4B5",
        }}
      >
        {value}
      </div>
    </div>
  );
}
