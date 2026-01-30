import { translateFirstWord, getTithiIndicator } from '../translations';

export default function CalendarGrid({ days, selectedDate, onSelect, language, translations }) {
  const parseDate = (dateStr) => {
    const [day, month, year] = dateStr.split('/');
    return new Date(year, month - 1, day);
  };

  const firstDay = parseDate(days[0].date).getDay();
  const today = new Date();
  const todayStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

  const paddedDays = [...Array(firstDay).fill(null), ...days];

  return (
    <div>
      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2 mb-3">
        {translations.weekdaysShort.map((wd, idx) => (
          <div
            key={idx}
            className="text-xs sm:text-sm font-black tracking-[0.1em] uppercase text-amber-900 text-center py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-gradient-to-br from-yellow-200/80 via-amber-100/70 to-yellow-300/80 border-2 border-amber-400/50 shadow-lg"
          >
            {wd}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {paddedDays.map((day, idx) => {
          if (!day) {
            return (
              <div
                key={`empty-${idx}`}
                className="aspect-square rounded-lg sm:rounded-xl bg-gradient-to-br from-yellow-100/30 to-amber-100/30 border border-yellow-300/25"
              />
            );
          }

          const dayDate = parseDate(day.date);
          const isToday = day.date === todayStr;
          const isSelected = day.date === selectedDate;
          const hasFestival = day.Festivals && day.Festivals.length > 0;

          // Translate the Tithi name
          const translatedTithi = translateFirstWord(day.Tithi, translations);
          
          // Check for Purnima/Amavasya
          const tithiIndicator = getTithiIndicator(day.Tithi);

          return (
            <button
              key={day.date}
              onClick={() => onSelect(day)}
              className={[
                "group aspect-square rounded-lg sm:rounded-xl text-left p-1.5 sm:p-2.5 transition-all duration-200",
                "border-2 relative overflow-hidden flex flex-col",
                isSelected
                  ? "bg-gradient-to-br from-orange-200/60 via-yellow-200/55 to-amber-200/60 border-orange-500/70 shadow-[0_8px_28px_rgba(251,146,60,0.4)] ring-2 ring-orange-400/50"
                  : "bg-gradient-to-br from-yellow-50/80 via-amber-50/75 to-orange-50/80 border-amber-400/40 hover:border-orange-500/60 hover:shadow-[0_4px_20px_rgba(251,146,60,0.25)]",
              ].join(" ")}
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute -inset-10 bg-gradient-to-br from-orange-300/20 via-yellow-300/15 to-amber-300/20 blur-xl" />
              </div>

              {/* Top section - Day number and indicators */}
              <div className="relative flex items-start justify-between gap-0.5 sm:gap-1 mb-auto">
                <div className="flex-shrink-0">
                  {/* Day number */}
                  <div className="text-lg sm:text-xl md:text-2xl font-black leading-none text-amber-900 drop-shadow-sm">
                    {dayDate.getDate()}
                  </div>
                </div>

                {/* Status indicators */}
                <div className="flex flex-col items-end gap-0.5 sm:gap-1 flex-shrink-0">
                  {isToday && (
                    <span className="inline-flex items-center gap-0.5 sm:gap-1 text-[8px] sm:text-[9px] font-bold text-amber-900 bg-yellow-400/60 px-1 sm:px-1.5 py-0.5 rounded border border-yellow-500/50 shadow-md">
                      <span className="h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full bg-yellow-600 shadow-[0_0_12px_rgba(202,138,4,0.8)] animate-pulse" />
                    </span>
                  )}
                  {hasFestival && (
                    <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-gradient-to-br from-red-500 to-orange-600 shadow-[0_0_14px_rgba(239,68,68,0.7)] border border-red-400/40" />
                  )}
                  {/* Purnima/Amavasya Indicator */}
                  {tithiIndicator && (
                    <span className={`text-xs sm:text-sm ${tithiIndicator.type === 'purnima' ? 'drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]' : 'opacity-80'}`}>
                      {tithiIndicator.symbol}
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom section - Tithi (SINGLE LINE, smaller font in mobile) */}
              <div className="relative mt-auto">
                {/* Tithi - Single line, no wrap, truncate if needed */}
                <div className="text-[8px] sm:text-[10px] md:text-xs text-amber-800/80 font-bold leading-tight truncate">
                  {translatedTithi}
                </div>
              </div>

              {/* Festival name - Below tithi */}
              {hasFestival && (
                <div className="relative mt-0.5 sm:mt-1 text-[8px] sm:text-[9px] md:text-[10px] text-red-700 font-bold line-clamp-1 leading-tight drop-shadow-sm">
                  {day.Festivals.join(", ")}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
