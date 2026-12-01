import { useState, useEffect } from "react";
import { Calendar, MoonStar } from "lucide-react";

// Pure JS Hijri conversion (No external libraries, no TypeScript errors)
const getHijriDate = (date: Date) => {
  const d = date.getDate();
  const m = date.getMonth() + 1;
  const y = date.getFullYear();

  let m1 = m;
  let y1 = y;
  if (m1 < 3) {
    y1 -= 1;
    m1 += 12;
  }

  const a = Math.floor(y1 / 100);
  const b = 2 - a + Math.floor(a / 4);
  const jd = Math.floor(365.25 * (y1 + 4716)) + Math.floor(30.6001 * (m1 + 1)) + d + b - 1524;

  // FIXED: Using a ternary operator to define 'c' as a const instantly
  
  

  const iyear = 10631 / 30;
  const epochastro = 1948084;
  const shift1 = 8.01 / 60;

  let z = jd - epochastro;
  const cyc = Math.floor(z / 10631);
  z = z - 10631 * cyc;
  const j = Math.floor((z - shift1) / iyear);
  const iy = 30 * cyc + j;
  z = z - Math.floor(j * iyear + shift1);
  let im = Math.floor((z + 28.5001) / 29.5);
  if (im === 13) im = 12;
  const id = z - Math.floor(29.5001 * im - 29);

  return { day: id, month: im, year: iy };
};

const hijriMonthNames = [
  "Muharram", "Safar", "Rabi' al-Awwal", "Rabi' al-Thani",
  "Jumada al-Awwal", "Jumada al-Thani", "Rajab", "Sha'ban",
  "Ramadan", "Shawwal", "Dhu al-Qi'dah", "Dhu al-Hijjah"
];

export default function DateDisplay() {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setDate(new Date()), 60000); 
    return () => clearInterval(timer);
  }, []);

  const gregorianDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);

  const h = getHijriDate(date);
  const hijriDateString = `${hijriMonthNames[h.month - 1]} ${h.day}, ${h.year} AH`;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-16 bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 sm:p-8 w-full max-w-4xl mx-auto border border-sage relative overflow-hidden">
      
      <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-bl-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-deep/5 rounded-tr-full pointer-events-none" />

      <div className="flex items-center gap-5 relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-sage/50 flex items-center justify-center text-emerald-forest border border-sage/50 shadow-sm">
          <Calendar size={28} />
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] text-emerald-forest uppercase tracking-[0.2em] font-bold mb-1">Gregorian</span>
          <span className="text-lg sm:text-xl font-serif text-emerald-deep whitespace-nowrap">{gregorianDate}</span>
        </div>
      </div>

      <div className="hidden sm:block w-px h-16 bg-sage" />
      <div className="block sm:hidden w-24 h-px bg-sage" />

      <div className="flex items-center gap-5 relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold border border-gold/20 shadow-sm">
          <MoonStar size={28} />
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] text-gold uppercase tracking-[0.2em] font-bold mb-1">Hijri</span>
          <span className="text-lg sm:text-xl font-serif text-emerald-deep whitespace-nowrap">
            {hijriDateString}
          </span>
        </div>
      </div>
    </div>
  );
}