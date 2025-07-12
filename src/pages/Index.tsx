import { Navigation } from "@/components/Navigation";
import { HeroCard } from "@/components/HeroCard";
import { PrayerTimes } from "@/components/PrayerTimes";
import { MonthlyCalendar } from "@/components/MonthlyCalendar";
import { DonateBanner } from "@/components/DonateBanner";
import { ServicesSection } from "@/components/ServicesSection";
import { WelcomeSection } from "@/components/WelcomeSection";
import { EventsSection } from "@/components/EventsSection";
import { ContactSection } from "@/components/contact";
import img from "@/assets/hero-bg.png";
import { useEffect, useState } from "react";
import axios from "axios";
import HeroSection from "@/components/herosection";
import PrayerTimesSection from "@/components/prayertime-page";
import logo from "@/assets/jellylabs.png";

function useIsLgScreen() {
  const [isLg, setIsLg] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    setIsLg(mq.matches);
    const handler = (e) => setIsLg(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return isLg;
}

const Index = () => {
  function getTodayTime(time: string) {
    const [hh, mm] = time.replace(/\s/g, '').split(":").map(Number);
    const now = new Date();
    now.setHours(hh, mm, 0, 0);
    return now;
  }
  const [data, setData] = useState<any[]>([]);
  const now = new Date();
  let nextPrayer = "";
  let nextPrayerTime = "";

  if (data && data.length > 0) {
    const upcoming = data.find(p => getTodayTime(p.adhan) > now);
    if (upcoming) {
      nextPrayer = upcoming.name;
      nextPrayerTime = upcoming.adhan;
    } else {
      nextPrayer = data[0].name;
      nextPrayerTime = data[0].adhan;
    }
  }

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Arabic names lookup
  const arabicMap: Record<string, string> = {
    Fajr: "الفجر",
    Dhuhr: "الظهر",
    Asr: "العصر",
    Maghrib: "المغرب",
    Isha: "العشاء",
    Jumma: "الجمعة",
  };
  function formatAdhan(time: string): string {
    const [hh, mm] = time.split(":");
    return `${hh} : ${mm}`;
  }

  const [prayerTimes, setPrayerTimes] = useState<any>([])

  const isLg = useIsLgScreen();
  useEffect(() => {
    axios
      .get<any>("https://prayer-time-backend.onrender.com/data")
      .then(({ data: raw }) => {
        const base: any[] = [
          { name: "Fajr", adhan: formatAdhan(raw.fajr), iqamah: formatAdhan(raw.fajr_Iqamah) },
          { name: "Dhuhr", adhan: formatAdhan(raw.dhuhr), iqamah: formatAdhan(raw.dhuhr_Iqamah) },
          { name: "Asr", adhan: formatAdhan(raw.asr), iqamah: formatAdhan(raw.asr_Iqamah) },
          {
            name: "Maghrib",
            adhan: formatAdhan(raw.maghrib ?? raw["maghrid"]),    // fallback if typo
            iqamah: formatAdhan(raw.maghrib_Iqamah)
          },
          { name: "Isha", adhan: formatAdhan(raw.isha), iqamah: formatAdhan(raw.isha_Iqamah) },
        ];

        // Insert Jumma after Dhuhr if present
        const isFriday = new Date().getDay() === 5;
        if (isFriday && raw.jumma) {
          base.splice(2, 0, {
            name: "Jumma",
            arabicName: "الجمعة",
            adhan: formatAdhan(raw.jumma),
          });
        }

        // Filter out any entries missing adhan
        const prayers = base.filter(p => typeof p.adhan === "string");

        // Flag the next upcoming prayer
        const now = new Date();
        const nextIdx = prayers.findIndex(p => {
          const [h, m] = p.adhan.split(":").map(Number);
          const adhanTime = new Date();
          adhanTime.setHours(h, m, 0, 0);
          return adhanTime > now;
        });
        if (nextIdx >= 0) prayers[nextIdx].isNext = true;

        // Add arabic names
        prayers.forEach(p => {
          p.arabicName = arabicMap[p.name];
        });

        setData(prayers);
      })
      .catch(err => {
        console.error(err);
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className={` min-h-screen `}>
      <Navigation />
      <main className="">
        <HeroSection />
        {/* <HeroCard nextPrayer={nextPrayer} nextPrayerTime={nextPrayerTime} /> */}
        {/* <PrayerTimes data={data} /> */}
        <PrayerTimesSection data={data} />
        <ServicesSection />
        <ContactSection />
        {/* <WelcomeSection />
        <MonthlyCalendar />
        <EventsSection />
        <DonateBanner /> */}
      </main>
      <footer className=" py-8 border-t border-border/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-1 sm:flex-row sm:justify-center sm:gap-2">
            <p className="text-xs text-muted-foreground">
              Developed by{" "}
              <a
                href="https://jellylabs.co.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-blue-600 transition"
              >
                jellylabs
              </a>
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Index;
