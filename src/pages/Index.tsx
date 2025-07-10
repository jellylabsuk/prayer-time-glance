import { Navigation } from "@/components/Navigation";
import { HeroCard } from "@/components/HeroCard";
import { PrayerTimes } from "@/components/PrayerTimes";
import { MonthlyCalendar } from "@/components/MonthlyCalendar";
import { DonateBanner } from "@/components/DonateBanner";
import { ServicesSection } from "@/components/ServicesSection";
import { WelcomeSection } from "@/components/WelcomeSection";
import { EventsSection } from "@/components/EventsSection";

const Index = () => {
  // In a real app, these would come from an API or location-based calculation
  const nextPrayer = "Fajr";
  const nextPrayerTime = "5:30";

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <HeroCard nextPrayer={nextPrayer} nextPrayerTime={nextPrayerTime} />
        <PrayerTimes />
        <ServicesSection />
        <WelcomeSection />
        <MonthlyCalendar />
        <EventsSection />
        <DonateBanner />
      </main>
      
      <footer className="mt-16 py-8 border-t border-border/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Made with ❤️ for the Muslim community
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Prayer times may vary. Please verify with your local mosque.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
