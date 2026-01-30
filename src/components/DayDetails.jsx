import { translateText } from '../translations';

export default function DayDetails({ day, language, translations }) {
  if (!day) {
    return (
      <div className="text-amber-800/60 text-base sm:text-lg p-4">
        {translations.selectDate}
      </div>
    );
  }

  const parseDate = (dateStr) => {
    const [d, m, y] = dateStr.split('/');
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

  const v = (key) => (day?.[key] ? translateText(day[key], translations) : "—");

  return (
    <div className="relative">
      {/* Sticky Header */}
      <div className="sticky top-0 z-30 -mx-4 sm:-mx-6 px-4 sm:px-6 pt-0 pb-3 bg-gradient-to-b from-white/95 via-yellow-50/95 to-transparent backdrop-blur-sm">
        <div className="rounded-2xl bg-gradient-to-br from-orange-200/50 via-yellow-200/45 to-amber-200/50 border-2 border-amber-400/50 p-4 sm:p-5 shadow-2xl">
          <div className="flex items-center gap-3 mb-2 sm:mb-3">
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-gradient-to-br from-orange-500 via-yellow-500 to-amber-500 flex items-center justify-center shadow-xl ring-2 ring-amber-400/40">
              <span className="text-white font-black text-xl sm:text-2xl drop-shadow-lg">
                {dayNum}
              </span>
            </div>
            <div>
              <div className="text-xs sm:text-sm font-bold text-amber-800/90 uppercase tracking-[0.15em]">
                {translations.weekday}
              </div>
              <div className="text-sm sm:text-base text-amber-700/70 mt-0.5 font-semibold">
                {monthName} {year}
              </div>
            </div>
          </div>
          
          <div className="text-base sm:text-lg font-bold text-amber-900 leading-snug mb-3">
            {prettyDate}
          </div>

          {/* Festival Badge */}
          {day.Festivals && day.Festivals.length > 0 ? (
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-500/40 to-orange-500/40 border-2 border-red-500/50 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold text-white shadow-xl">
              <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-red-400 shadow-[0_0_16px_rgba(248,113,113,0.8)] animate-pulse" />
              {day.Festivals.join(", ")}
            </div>
          ) : (
            <div className="text-xs sm:text-sm text-amber-700/40">{translations.noFestivalListed}</div>
          )}

          {/* Paksha Badge */}
          {v("Paksha") !== "—" && (
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/40 border-2 border-amber-500/50 px-3 py-1 text-xs sm:text-sm font-bold text-amber-900 ml-2 mt-2 shadow-lg">
              <span className="text-amber-700 text-base">◐</span>
              {v("Paksha")}
            </div>
          )}
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="space-y-3 sm:space-y-4 max-h-[calc(100vh-320px)] sm:max-h-[calc(100vh-280px)] overflow-y-auto pr-1 sm:pr-2 custom-scrollbar pt-2">
        {/* Panchang Elements */}
        <div className="rounded-2xl bg-gradient-to-br from-yellow-100/70 via-amber-100/60 to-orange-100/70 border-2 border-amber-400/50 p-4 sm:p-5 shadow-xl">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <div className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-amber-500 shadow-[0_0_14px_rgba(245,158,11,0.7)]" />
            <h3 className="text-sm sm:text-base font-black text-amber-900 uppercase tracking-[0.15em]">
              {translations.panchangElements}
            </h3>
          </div>

          <div className="space-y-2 sm:space-y-3">
            <div className="rounded-xl bg-gradient-to-r from-yellow-200/60 to-amber-200/50 border-2 border-amber-400/40 p-3 sm:p-4 hover:border-amber-500/55 transition-all shadow-lg">
              <div className="text-xs sm:text-sm text-amber-800/80 uppercase tracking-[0.15em] font-bold mb-2">
                {translations.tithi}
              </div>
              <div className="text-base sm:text-lg text-amber-950 font-bold leading-snug">
                {v("Tithi")}
              </div>
            </div>

            <div className="rounded-xl bg-gradient-to-r from-yellow-200/60 to-amber-200/50 border-2 border-amber-400/40 p-3 sm:p-4 hover:border-amber-500/55 transition-all shadow-lg">
              <div className="text-xs sm:text-sm text-amber-800/80 uppercase tracking-[0.15em] font-bold mb-2">
                {translations.nakshatra}
              </div>
              <div className="text-base sm:text-lg text-amber-950 font-bold leading-snug">
                {v("Nakshatra")}
              </div>
            </div>

            <div className="rounded-xl bg-gradient-to-r from-yellow-200/60 to-amber-200/50 border-2 border-amber-400/40 p-3 sm:p-4 hover:border-amber-500/55 transition-all shadow-lg">
              <div className="text-xs sm:text-sm text-amber-800/80 uppercase tracking-[0.15em] font-bold mb-2">
                {translations.yoga}
              </div>
              <div className="text-base sm:text-lg text-amber-950 font-bold leading-snug">
                {v("Yoga")}
              </div>
            </div>
          </div>
        </div>

        {/* Sun & Moon Timings */}
        <div className="rounded-2xl bg-gradient-to-br from-orange-100/70 via-yellow-100/60 to-amber-100/70 border-2 border-orange-400/50 p-4 sm:p-5 shadow-xl">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <span className="text-orange-600 text-xl sm:text-2xl drop-shadow-lg">☀</span>
            <h3 className="text-sm sm:text-base font-black text-amber-900 uppercase tracking-[0.15em]">
              {translations.sunMoonTimings}
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            <div className="rounded-xl bg-gradient-to-br from-yellow-200/70 to-orange-200/60 border-2 border-orange-400/50 p-3 sm:p-4 hover:border-orange-500/60 transition-all shadow-lg">
              <div className="text-xs sm:text-sm text-amber-800/85 uppercase tracking-[0.12em] font-bold mb-2">
                {translations.sunrise}
              </div>
              <div className="text-base sm:text-lg text-amber-950 font-black">
                {v("Sunrise")}
              </div>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-yellow-200/70 to-orange-200/60 border-2 border-orange-400/50 p-3 sm:p-4 hover:border-orange-500/60 transition-all shadow-lg">
              <div className="text-xs sm:text-sm text-amber-800/85 uppercase tracking-[0.12em] font-bold mb-2">
                {translations.sunset}
              </div>
              <div className="text-base sm:text-lg text-amber-950 font-black">
                {v("Sunset")}
              </div>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-amber-200/60 to-yellow-200/50 border-2 border-amber-400/40 p-3 sm:p-4 hover:border-amber-500/55 transition-all shadow-lg">
              <div className="text-xs sm:text-sm text-amber-800/80 uppercase tracking-[0.12em] font-bold mb-2">
                🌙 {translations.moonrise}
              </div>
              <div className="text-base sm:text-lg text-amber-950 font-black">
                {v("Moonrise")}
              </div>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-amber-200/60 to-yellow-200/50 border-2 border-amber-400/40 p-3 sm:p-4 hover:border-amber-500/55 transition-all shadow-lg">
              <div className="text-xs sm:text-sm text-amber-800/80 uppercase tracking-[0.12em] font-bold mb-2">
                🌙 {translations.moonset}
              </div>
              <div className="text-base sm:text-lg text-amber-950 font-black">
                {v("Moonset")}
              </div>
            </div>
          </div>
        </div>

        {/* Muhurta Timings */}
        <div className="rounded-2xl bg-gradient-to-br from-orange-100/75 via-red-100/60 to-yellow-100/70 border-2 border-red-400/50 p-4 sm:p-5 shadow-xl">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <div className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-red-500 shadow-[0_0_14px_rgba(239,68,68,0.7)]" />
            <h3 className="text-sm sm:text-base font-black text-red-900 uppercase tracking-[0.15em]">
              {translations.muhurtaTimings}
            </h3>
          </div>

          <div className="space-y-2 sm:space-y-3">
            {/* Auspicious Time */}
            <div className="rounded-xl bg-gradient-to-r from-yellow-200/70 to-amber-200/60 border-2 border-yellow-500/50 p-3 sm:p-4 hover:border-yellow-600/70 transition-all shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-yellow-700 text-lg sm:text-xl font-black">✓</span>
                <div className="text-xs sm:text-sm text-amber-800/90 uppercase tracking-[0.12em] font-bold">
                  {translations.abhijitAuspicious}
                </div>
              </div>
              <div className="text-base sm:text-lg text-amber-950 font-black">
                {v("Abhijit")}
              </div>
            </div>

            {/* Inauspicious Times */}
            <div className="space-y-2 sm:space-y-3">
              <div className="rounded-xl bg-gradient-to-r from-red-200/70 to-orange-200/60 border-2 border-red-400/50 p-3 sm:p-4 hover:border-red-500/65 transition-all shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red-700 text-lg sm:text-xl font-black">⚠</span>
                  <div className="text-xs sm:text-sm text-red-800/90 uppercase tracking-[0.12em] font-bold">
                    {translations.rahuKalam}
                  </div>
                </div>
                <div className="text-base sm:text-lg text-red-950 font-black">
                  {v("Rahu Kalam")}
                </div>
              </div>

              <div className="rounded-xl bg-gradient-to-r from-red-200/70 to-orange-200/60 border-2 border-red-400/50 p-3 sm:p-4 hover:border-red-500/65 transition-all shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red-700 text-lg sm:text-xl font-black">⚠</span>
                  <div className="text-xs sm:text-sm text-red-800/90 uppercase tracking-[0.12em] font-bold">
                    {translations.yamaganda}
                  </div>
                </div>
                <div className="text-base sm:text-lg text-red-950 font-black">
                  {v("Yamaganda")}
                </div>
              </div>

              <div className="rounded-xl bg-gradient-to-r from-red-200/70 to-orange-200/60 border-2 border-red-400/50 p-3 sm:p-4 hover:border-red-500/65 transition-all shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red-700 text-lg sm:text-xl font-black">⚠</span>
                  <div className="text-xs sm:text-sm text-red-800/90 uppercase tracking-[0.12em] font-bold">
                    {translations.gulikaiKalam}
                  </div>
                </div>
                <div className="text-base sm:text-lg text-red-950 font-black">
                  {v("Gulikai Kalam")}
                </div>
              </div>

              <div className="rounded-xl bg-gradient-to-r from-red-200/70 to-orange-200/60 border-2 border-red-400/50 p-3 sm:p-4 hover:border-red-500/65 transition-all shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red-700 text-lg sm:text-xl font-black">⚠</span>
                  <div className="text-xs sm:text-sm text-red-800/90 uppercase tracking-[0.12em] font-bold">
                    {translations.durMuhurtam}
                  </div>
                </div>
                <div className="text-base sm:text-lg text-red-950 font-black">
                  {v("Dur Muhurtam")}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom padding */}
        <div className="h-4 sm:h-6"></div>
      </div>
    </div>
  );
}
