import { useEffect, useState } from "react";
import axios from "axios";

import { Navigation } from "@/components/Navigation";
import HeroSection from "@/components/herosection";
import PrayerTimesSection from "@/components/prayertime-page";
import { ServicesSection } from "@/components/ServicesSection";
import { ContactSection } from "@/components/contact";
import logo from "@/assets/jellylabs.png";
import Prayer from "@/components/prayer";

const arabicMap: Record<string, string> = {
  Fajr: "الفجر",
  Dhuhr: "الظهر",
  Asr: "العصر",
  Maghrib: "المغرب",
  Isha: "العشاء",
  Jumma: "الجمعة",
};

function formatAdhan(time: string): string {
  // Ensure HH:mm format and handle undefined/null
  if (!time) return "";
  const [hh = "00", mm = "00"] = time.replace(/\s/g, '').split(":");
  return `${hh}:${mm}`;
}

function getTodayTime(time: string) {
  const [hh, mm] = time.replace(/\s/g, '').split(":").map(Number);
  const now = new Date();
  now.setHours(hh, mm, 0, 0);
  return now;
}

const Index = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cached = localStorage.getItem('prayer_times');
  if (cached) {
    setData(JSON.parse(cached));
    setLoading(false);
  }
  
  // Fetch and process prayer times
  useEffect(() => {
    setLoading(true);
    setError(null);

    axios
      .get<any>("https://prayer-time-backend.onrender.com/data",{timeout:6000})
      .then(({ data: raw }) => {
        const base: any[] = [
          { name: "Fajr", adhan: formatAdhan(raw.fajr), iqamah: formatAdhan(raw.fajr_Iqamah) },
          { name: "Dhuhr", adhan: formatAdhan(raw.dhuhr), iqamah: formatAdhan(raw.dhuhr_Iqamah) },
          { name: "Asr", adhan: formatAdhan(raw.asr), iqamah: formatAdhan(raw.asr_Iqamah) },
          {
            name: "Maghrib",
            adhan: formatAdhan(raw.maghrib ?? raw["maghrid"]), // fallback for typo
            iqamah: formatAdhan(raw.maghrib_Iqamah),
          },
          { name: "Isha", adhan: formatAdhan(raw.isha), iqamah: formatAdhan(raw.isha_Iqamah) },
        ];

        // Insert Jumma after Dhuhr if present and it's Friday
        const isFriday = new Date().getDay() === 5;
        if (isFriday && raw.jumma) {
          base.splice(2, 0, {
            name: "Jumma",
            adhan: formatAdhan(raw.jumma),
            arabicName: arabicMap["Jumma"],
          });
        }

        // Filter out any entries missing adhan
        const prayers = base.filter((p) => typeof p.adhan === "string" && p.adhan);

        // Flag the next upcoming prayer
        const now = new Date();
        const nextIdx = prayers.findIndex((p) => {
          const [h, m] = p.adhan.split(":").map(Number);
          const adhanTime = new Date();
          adhanTime.setHours(h, m, 0, 0);
          return adhanTime > now;
        });
        if (nextIdx >= 0) prayers[nextIdx].isNext = true;

        // Add Arabic names
        prayers.forEach((p) => {
          p.arabicName = arabicMap[p.name];
        });

        setData(prayers);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load prayer times. Please try again later.");
      })
      .finally(() => setLoading(false));
  }, []);

  // Find next prayer and its time
  const now = new Date();
  let nextPrayer = "";
  let nextPrayerTime = "";
  if (data && data.length > 0) {
    const upcoming = data.find((p) => getTodayTime(p.adhan) > now);
    if (upcoming) {
      nextPrayer = upcoming.name;
      nextPrayerTime = upcoming.adhan;
    } else {
      nextPrayer = data[0].name;
      nextPrayerTime = data[0].adhan;
    }
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
      <div className="py-12 flex flex-col items-center justify-center">
    <svg className="animate-spin h-10 w-10 text-blue-600 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
    </svg>
    {/* <div className="flex flex-col items-center gap-4">
      <div className="w-80 h-16 bg-gray-200 rounded-xl animate-pulse" />
      <div className="w-80 h-16 bg-gray-200 rounded-xl animate-pulse" />
      <div className="w-80 h-16 bg-gray-200 rounded-xl animate-pulse" />
    </div> */}
    <div className="mt-4 text-lg text-gray-500">Loading</div>
  </div>
      </div>
    );  
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <Navigation />
        <div className="text-lg text-red-600">{error}</div>
      </div>
    );
  }

  // Main content
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main>
        <HeroSection />
        {/* Example: Show next prayer card if you want */}
        {/* <HeroCard nextPrayer={nextPrayer} nextPrayerTime={nextPrayerTime} /> */}
        {/* <PrayerTimesSection data={data} /> */}
        <Prayer data={data} nextPrayer={nextPrayer} />
        <ServicesSection />
        <ContactSection />
        {/* Uncomment if you want more sections */}
        {/* <WelcomeSection /> */}
        {/* <MonthlyCalendar /> */}
        {/* <EventsSection /> */}
        {/* <DonateBanner /> */}
      </main>
      <footer className="py-4  border-border/30 mt-6  bg-black">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-1 sm:flex-row sm:justify-center sm:gap-2">
            <p className="text-xs text-white flex items-center gap-2">
              Developed by{" "}
              <a
                href="https://jellylabs.co.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-blue-600 transition"
              >jellylabs
              </a>
              <img
                src={logo}
                alt="Jellylabs logo"
                className="w-6 h-6"
                loading="lazy"
              />
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
