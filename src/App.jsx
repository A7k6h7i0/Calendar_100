import { useEffect, useMemo, useState } from "react";
import CalendarGrid from "./components/CalendarGrid";
import DayDetails from "./components/DayDetails";
import { translations, languages } from "./translations";

const YEARS = Array.from({ length: 100 }, (_, i) => 2026 + i);

function App() {
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(0);
  const [days, setDays] = useState([]);
  const [selectedDay, setSelectedDay] = useState(null);
  const [language, setLanguage] = useState("en");

  const t = translations[language];

  useEffect(() => {
    fetch(`/data/${year}.json`)
      .then((res) => res.json())
      .then((data) => {
        const monthDays = data.filter((d) => {
          const [day, m, y] = d.date.split("/");
          const dateMonth = parseInt(m, 10) - 1;
          return dateMonth === month;
        });

        setDays(monthDays);
        if (monthDays.length > 0) {
          setSelectedDay(monthDays[0]);
        }
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
      });
  }, [year, month]);

  const goPrevMonth = () => {
    if (month === 0) {
      if (year > 2026) {
        setYear(year - 1);
        setMonth(11);
      }
    } else {
      setMonth(month - 1);
    }
  };

  const goNextMonth = () => {
    if (month === 11) {
      if (year < 2125) {
        setYear(year + 1);
        setMonth(0);
      }
    } else {
      setMonth(month + 1);
    }
  };

  const monthLabel = useMemo(
    () => `${t.months[month]} ${year}`,
    [month, year, language]
  );

  if (!days.length)
    return (
      <div className="min-h-screen pasupu-kunkuma-bg grid place-items-center px-4 sm:px-6">
        <div className="glass rounded-2xl p-6 text-center max-w-md w-full border-2 border-orange-600/40 bg-white/80 backdrop-blur-sm shadow-2xl">
          <div className="mx-auto h-12 w-12 rounded-xl bg-gradient-to-br from-orange-600/60 to-yellow-500/60 animate-pulse shadow-xl" />
          <p className="mt-4 text-orange-900 font-bold text-base sm:text-lg">
            {t.loading}
          </p>
          <p className="mt-1 text-orange-800/70 text-sm sm:text-base">
            {t.fetchingData} {year}.
          </p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen pasupu-kunkuma-bg text-orange-900">
      {/* Top bar - Sacred Colors Theme */}
      <header className="sticky top-0 z-40 border-b-3 border-orange-600/40 bg-gradient-to-r from-yellow-400/95 via-orange-400/95 to-red-500/95 backdrop-blur-xl shadow-2xl">
        <div className="mx-auto max-w-full px-3 sm:px-6 py-3 sm:py-4">
          {/* Top row - Logo and Language */}
          <div className="flex items-center justify-between gap-2 sm:gap-3 mb-3">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-red-600 via-orange-500 to-yellow-500 border-3 border-white/60 shadow-2xl flex items-center justify-center flex-shrink-0 ring-2 ring-orange-600/50">
                <span className="text-white text-xl sm:text-2xl drop-shadow-lg">
                  🕉
                </span>
              </div>
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg md:text-xl font-black tracking-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] truncate">
                  {t.appTitle}
                </h1>
                <p className="text-[10px] sm:text-xs md:text-sm text-white/90 truncate font-bold hidden sm:block drop-shadow-sm">
                  {t.appSubtitle}
                </p>
              </div>
            </div>

            {/* Language Selector */}
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="rounded-lg sm:rounded-xl px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm bg-white/90 text-orange-900 border-2 border-orange-600/50 focus:border-red-600/70 outline-none font-bold shadow-lg hover:bg-white transition"
              aria-label="Select Language"
            >
              {languages.map((lang) => (
                <option
                  key={lang.code}
                  value={lang.code}
                  className="bg-white font-bold"
                >
                  {lang.nativeName}
                </option>
              ))}
            </select>
          </div>

          {/* Bottom row - Navigation */}
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
            <button
              onClick={goPrevMonth}
              className="rounded-lg sm:rounded-xl px-2.5 sm:px-3 py-1.5 sm:py-2 text-sm sm:text-base text-white hover:bg-white/30 transition border-2 border-white/50 font-black shadow-lg backdrop-blur-sm"
              aria-label="Previous month"
            >
              ←
            </button>

            <div className="rounded-lg sm:rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base font-black min-w-[140px] sm:min-w-[160px] text-center bg-white/90 border-2 border-orange-600/50 text-orange-900 shadow-lg">
              {monthLabel}
            </div>

            <button
              onClick={goNextMonth}
              className="rounded-lg sm:rounded-xl px-2.5 sm:px-3 py-1.5 sm:py-2 text-sm sm:text-base text-white hover:bg-white/30 transition border-2 border-white/50 font-black shadow-lg backdrop-blur-sm"
              aria-label="Next month"
            >
              →
            </button>

            <select
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="rounded-lg sm:rounded-xl px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm bg-white/90 text-orange-900 border-2 border-orange-600/50 focus:border-red-600/70 outline-none font-bold shadow-lg"
              aria-label="Select year"
            >
              {YEARS.map((y) => (
                <option key={y} value={y} className="bg-white font-bold">
                  {y}
                </option>
              ))}
            </select>

            <select
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="rounded-lg sm:rounded-xl px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm bg-white/90 text-orange-900 border-2 border-orange-600/50 focus:border-red-600/70 outline-none font-bold shadow-lg"
              aria-label="Select month"
            >
              {t.months.map((m, idx) => (
                <option key={idx} value={idx} className="bg-white font-bold">
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* Content - Sacred Colors */}
      <main className="mx-auto max-w-full px-3 sm:px-6 py-4 sm:py-6 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-4 sm:gap-6">
        <section className="rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 bg-white/85 backdrop-blur-sm border-3 border-orange-500/40 shadow-2xl">
          <div className="flex items-center justify-between gap-2 sm:gap-3 mb-3 sm:mb-4">
            <h2 className="text-sm sm:text-base md:text-lg font-black text-orange-900 drop-shadow-sm">
              📅 {t.calendar}
            </h2>
            <div className="text-[10px] sm:text-xs md:text-sm text-orange-700/80 font-bold">
              {t.tapDate}
            </div>
          </div>

          <CalendarGrid
            days={days}
            selectedDate={selectedDay?.date}
            onSelect={(day) => setSelectedDay(day)}
            language={language}
            translations={t}
          />
        </section>

        <aside className="rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 bg-white/85 backdrop-blur-sm border-3 border-orange-500/40 shadow-2xl">
          <div className="flex items-center justify-between gap-2 sm:gap-3 mb-3 sm:mb-4">
            <h2 className="text-sm sm:text-base md:text-lg font-black text-orange-900 drop-shadow-sm">
              📖 {t.dayDetails}
            </h2>
            <div className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-red-600 shadow-[0_0_20px_rgba(220,38,38,0.8)] animate-pulse" />
          </div>

          <DayDetails day={selectedDay} language={language} translations={t} />
        </aside>
      </main>

      <footer className="mx-auto max-w-full px-4 sm:px-6 pb-6 sm:pb-8 text-center text-[10px] sm:text-xs text-orange-800/60 font-bold">
        {t.builtWith} {new Date().getFullYear()}
      </footer>
    </div>
  );
}

export default App;
