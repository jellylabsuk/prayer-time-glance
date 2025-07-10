import { Clock } from "lucide-react";
import { useState, useEffect } from "react";
import islamicPattern from "@/assets/islamic-pattern.jpg";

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

  return (
    <div className="hero-card masjid-card rounded-2xl p-8 md:p-12 mb-8 animate-fade-in relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/5">
      {/* Floating decorative elements */}
      <div className="absolute top-8 right-8 w-16 h-16 bg-primary/10 rounded-full animate-pulse-gentle"></div>
      <div className="absolute bottom-12 left-12 w-8 h-8 bg-accent/20 rounded-full animate-pulse-gentle" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 right-16 w-4 h-4 bg-primary/20 rounded-full animate-pulse-gentle" style={{ animationDelay: '2s' }}></div>
      
      <div className="relative z-10">
        {/* Islamic Quote */}
        <div className="text-center mb-8">
          <p className="text-lg md:text-xl font-medium text-primary/80 mb-2 italic">
            "Indeed We Belong to Allah, and"
          </p>
          <p className="text-lg md:text-xl font-medium text-primary/80 italic">
            "Indeed to Him We Will Return"
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Next Prayer: <span className="text-primary">{nextPrayer}</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-4">
              in <span className="font-semibold text-accent">{timeRemaining}</span>
            </p>
            <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{nextPrayerTime}</span>
            </div>
          </div>
          
          <div className="circular-progress relative">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
              {/* Background circle */}
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="hsl(var(--muted))"
                strokeWidth="8"
              />
              {/* Progress circle */}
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
          </div>
        </div>
      </div>
    </div>
  );
}