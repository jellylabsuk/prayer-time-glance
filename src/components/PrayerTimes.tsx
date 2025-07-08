import { Clock, Volume2 } from "lucide-react";

interface PrayerTime {
  name: string;
  adhan: string;
  iqamah?: string;
  isNext?: boolean;
}

const prayerTimes: PrayerTime[] = [
  { name: "Fajr", adhan: "5:30", iqamah: "5:45", isNext: true },
  { name: "Dhuhr", adhan: "12:45", iqamah: "1:00" },
  { name: "Asr", adhan: "3:20", iqamah: "3:30" },
  { name: "Maghrib", adhan: "6:15", iqamah: "6:20" },
  { name: "Isha", adhan: "7:45", iqamah: "8:00" },
];

export function PrayerTimes() {
  return (
    <div className="masjid-card rounded-2xl p-6 mb-8 animate-slide-up">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <Clock className="h-5 w-5 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">Today's Prayers</h2>
      </div>
      
      <div className="space-y-0">
        {prayerTimes.map((prayer, index) => (
          <div
            key={prayer.name}
            className={`prayer-row flex items-center justify-between py-4 px-2 rounded-lg transition-all duration-200 ${
              prayer.isNext ? 'bg-primary/5 border-l-4 border-primary' : ''
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                prayer.isNext 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted text-muted-foreground'
              }`}>
                <Volume2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className={`font-semibold ${
                  prayer.isNext ? 'text-primary' : 'text-foreground'
                }`}>
                  {prayer.name}
                </h3>
                {prayer.isNext && (
                  <span className="text-xs text-accent font-medium">Next Prayer</span>
                )}
              </div>
            </div>
            
            <div className="text-right">
              <div className={`font-bold text-lg ${
                prayer.isNext ? 'text-primary' : 'text-foreground'
              }`}>
                {prayer.adhan}
              </div>
              {prayer.iqamah && (
                <div className="text-sm text-muted-foreground">
                  Iqamah: {prayer.iqamah}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-muted/30 rounded-xl border border-border/50">
        <p className="text-sm text-muted-foreground text-center">
          Prayer times are calculated for your location. 
          <span className="text-accent font-medium ml-1">Enable location services for accuracy.</span>
        </p>
      </div>
    </div>
  );
}