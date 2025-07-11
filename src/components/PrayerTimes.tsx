import { Clock, Volume2 } from "lucide-react";
import bgFajr from "@/assets/fajr.jpeg";
import bgDhuhr from "@/assets/dhuhr.jpeg";
import bgAsr from "@/assets/asar.jpeg";
import bgMaghrib from "@/assets/maghrid.jpeg";
import bgIsha from "@/assets/isha.jpeg";

interface PrayerTime {
  name: string;
  arabicName: string;
  adhan: string;
  iqamah?: string;
  isNext?: boolean;
}

// const prayerTimes: PrayerTime[] = [
//   { name: "Fajr", arabicName: "الفجر", adhan: "5:30", iqamah: "5:45", isNext: true },
//   { name: "Dhuhr", arabicName: "الظهر", adhan: "12:45", iqamah: "1:00" },
//   { name: "Asr", arabicName: "العصر", adhan: "3:20", iqamah: "3:30" },
//   { name: "Maghrib", arabicName: "المغرب", adhan: "6:15", iqamah: "6:20" },
//   { name: "Isha", arabicName: "العشاء", adhan: "7:45", iqamah: "8:00" },
// ];

const prayerBg: { [key: string]: string } = {
  Fajr: bgFajr,
  Dhuhr: bgDhuhr,
  Asr: bgAsr,
  Maghrib: bgMaghrib,
  Isha: bgIsha,
};


export function PrayerTimes({data}: {data: any}) {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 mb-8 animate-slide-up relative" >
      {/* header */}
      <div className="flex items-center justify-center gap-3 mb-6 z-10 relative">
        <h2 className="text-2xl font-bold text-gray-800">Today's Prayers Times</h2>
      </div>

      {/* list */}
      <div className="space-y-5">
        {data.map((prayer) => (
          <div
            key={prayer.name}
            className={`
              relative prayer-row flex items-center justify-between py-4 px-2 rounded-lg transition-all duration-200 border-none
              overflow-hidden
              ${prayer.isNext
                ? 'shadow-lg scale-[1.02] bg-blue-50'
                : 'hover:bg-gray-50 bg-white'
              }
            `}
            style={{
              backgroundImage: `url(${prayerBg[prayer.name]})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              zIndex: 2,
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0, 0, 0, 0.3)', // Black with 50% opacity
                zIndex: 1,
                pointerEvents: 'none',
              }}
            />
            {/* Row content */}
            <div className="relative z-10 flex items-center gap-4">
              <div>
                <h3 className={`font-semibold text-white drop-shadow`}>
                  {prayer.name}
                </h3>
                <h3 className={`font-semibold text-white drop-shadow`}>
                  {prayer.arabicName}
                </h3>
              </div>
            </div>
            <div className="relative z-10 text-right">
              <div className="font-bold text-lg text-white drop-shadow">{prayer.adhan}</div>
              {prayer.iqamah && (
                <div className="text-sm text-white/80">Iqamah: {prayer.iqamah}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}