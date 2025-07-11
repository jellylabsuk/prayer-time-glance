import { Clock } from "lucide-react";
import { useState, useEffect } from "react";
import islamicPattern from "@/assets/islamic-pattern.jpg";
import bgFajr from "@/assets/fajr.jpeg";
import bgDhuhr from "@/assets/dhuhr.jpeg";
import bgAsr from "@/assets/asar.jpeg";
import bgMaghrib from "@/assets/maghrid.jpeg";
import bgIsha from "@/assets/isha.jpeg";
// import bgImage2 from "@/assets/asar.jpeg";

interface HeroCardProps {
  nextPrayer: string;
  nextPrayerTime: string;
}

export function HeroCard({ nextPrayer, nextPrayerTime }: HeroCardProps) {
  const [timeRemaining, setTimeRemaining] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const now = new Date();
      const [hours, minutes] = nextPrayerTime.split(':').map(Number);
      const nextPrayerDate = new Date();
      nextPrayerDate.setHours(hours, minutes, 0, 0);

      // If prayer time has passed today, set it for tomorrow
      if (nextPrayerDate <= now) {
        nextPrayerDate.setDate(nextPrayerDate.getDate() + 1);
      }

      const diff = nextPrayerDate.getTime() - now.getTime();
      const hoursLeft = Math.floor(diff / (1000 * 60 * 60));
      const minutesLeft = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      setTimeRemaining(`${hoursLeft}h ${minutesLeft}m`);

      // Calculate progress (assuming 24-hour cycle)
      const totalMinutesInDay = 24 * 60;
      const elapsedMinutes = now.getHours() * 60 + now.getMinutes();
      const progressPercent = (elapsedMinutes / totalMinutesInDay) * 100;
      setProgress(progressPercent);
    };

    calculateTimeRemaining();
    const interval = setInterval(calculateTimeRemaining, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [nextPrayerTime]);

  const bgImage = {
    Fajr: bgFajr,
    Dhuhr: bgDhuhr,
    Asr: bgAsr,
    Maghrib: bgMaghrib,
    Isha: bgIsha,
  };


  return (
    <div
      className="hero-card masjid-card rounded-2xl p-8 md:p-12 mb-8 animate-fade-in relative overflow-hidden border-none"
      style={{
        backgroundImage: `url(${bgImage[nextPrayer]})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay for background opacity */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.3)', // Black with 50% opacity
          zIndex: 1,
          pointerEvents: 'none',
          backdropFilter: 'blur(1px)', // optional blur for more “softness”
          // WebkitBackdropFilter: 'blur(2px)',
        }}
      />

      <div className="relative z-10 flex flex-col-reverse md:flex-row items-center justify-center gap-8">
        {/* Islamic Quote */}
        {/* <div className="text-center ">
          <p className="text-lg md:text-xl font-medium text-black mb-2 italic">
            "Indeed We Belong to Allah, and"
          </p>
          <p className="text-lg md:text-xl font-medium text-black italic">
            "Indeed to Him We Will Return"
          </p>
        </div> */}

        <div className="flex flex-col md:flex-row items-center justify-start gap-8" >
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Next Prayer: <span className="text-white">{nextPrayer}</span>
            </h1>
            <p className="text-xl text-white mb-4">
              at <span className="font-semibold text-white">{nextPrayerTime}</span>
            </p>
            <div className="flex items-center justify-center md:justify-start gap-2 text-white">
              <Clock className="h-4 w-4" />
              <span>{timeRemaining}</span>
            </div>
          </div>

          {/* <div className="circular-progress relative">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
              
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="hsl(var(--muted))"
                strokeWidth="8"
              />
              
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 50}`}
                strokeDashoffset={`${2 * Math.PI * 50 * (1 - progress / 100)}`}
                className="transition-all duration-300 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{Math.round(progress)}%</div>
                <div className="text-xs text-muted-foreground">of day</div>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
}