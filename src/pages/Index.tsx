import { Navigation } from "@/components/Navigation";
import { HeroCard } from "@/components/HeroCard";
import { PrayerTimes } from "@/components/PrayerTimes";
import { MonthlyCalendar } from "@/components/MonthlyCalendar";
import { DonateBanner } from "@/components/DonateBanner";
import { ServicesSection } from "@/components/ServicesSection";
import { WelcomeSection } from "@/components/WelcomeSection";
import { EventsSection } from "@/components/EventsSection";
import img from "@/assets/hero-bg.png";
import { useEffect, useState } from "react";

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
  // In a real app, these would come from an API or location-based calculation
  const nextPrayer = "Fajr";
  const nextPrayerTime = "5:30";

  const isLg = useIsLgScreen();

  return (
    <div
    className={`
      min-h-screen
      bg-[#3a3434d7]
      lg:bg-[#ffffffd7]
    `}
    style={
      isLg
        ? {} // no background image on lg and up
        : {
            backgroundImage: `url(${img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }
    }
  >
      <Navigation />
      
      <main className="container mx-auto px-4 py-8 max-w-[600px]">
        <HeroCard nextPrayer={nextPrayer} nextPrayerTime={nextPrayerTime} />
        <PrayerTimes />
        {/* <ServicesSection />
        <WelcomeSection />
        <MonthlyCalendar />
        <EventsSection />
        <DonateBanner /> */}
      </main>
      {/* <footer className="mt-16 py-8 border-t border-border/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs text-muted-foreground mt-2">
            Prayer times may vary. Please verify with your local mosque.
          </p>
        </div>
      </footer> */}
    </div>
  );
};

export default Index;
