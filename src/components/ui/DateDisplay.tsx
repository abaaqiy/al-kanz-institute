import { useState, useEffect } from "react";
import { Calendar, MoonStar } from "lucide-react";

// --- PURE MATHEMATICAL HIJRI CONVERSION ---
function getHijriDate(gregorianDate: Date) {
  const d = gregorianDate.getDate();
  const m = gregorianDate.getMonth() + 1; // 1-12
  const y = gregorianDate.getFullYear();

  let m1 = m;
  let y1 = y;
  if (m1 < 3) {
    y1 -= 1;
    m1 += 12;
  }

  let a = Math.floor(y1 / 100);
  let b = 2 - a + Math.floor(a / 4);
  if (y1 < 1583) b = 0;
  if (y1 === 1582) {
    if (m1 > 10) b = -10;
    if (m1 === 10) {
      b = 0;
      if (d > 4) b = -10;
    }
  }

  const jd = Math.floor(365.25 * (y1 + 4716)) + Math.floor(30.6001 * (m1 + 1)) + d + b - 1524;

  let c = 0;
  if (jd > 2299160) {
    a = Math.floor((jd - 1867216.25) / 36524.25);
    c = 1 + a - Math.floor(a / 4);
  }
  const bb = jd + c + 1524;
  let cc = Math.floor((bb - 122.1) / 365.25);
  const dd = Math.floor(365.25 * cc);
  const ee = Math.floor((bb - dd) / 30.6001);
  let month = ee - 1;
  if (ee > 13) {
    cc += 1;
    month = ee - 13;
  }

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
}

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

  // Gregorian calculation
  const gregorianDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);

  // Hijri calculation via pure math
  const h = getHijriDate(date);
  const hijriDateString = `${hijriMonthNames[h.month - 1]} ${h.day}, ${h.year} AH`;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-16 bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 sm:p-8 w-full max-w-4xl mx-auto border border-sage relative overflow-hidden">
      
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-bl-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-deep/5 rounded-tr-full pointer-events-none" />

      {/* Gregorian Display */}
      <div className="flex items-center gap-5 relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-sage/50 flex items-center justify-center text-emerald-forest border border-sage/50 shadow-sm">
          <Calendar size={28} />
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] text-emerald-forest uppercase tracking-[0.2em] font-bold mb-1">Gregorian</span>
          <span className="text-lg sm:text-xl font-serif text-emerald-deep whitespace-nowrap">{gregorianDate}</span>
        </div>
      </div>

      {/* Divider */}
      <div className="hidden sm:block w-px h-16 bg-sage" />
      <div className="block sm:hidden w-24 h-px bg-sage" />

      {/* Hijri Display */}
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