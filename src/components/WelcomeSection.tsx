import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, MapPin, Mail } from "lucide-react";

export const WelcomeSection = () => {
  return (
    <section className="py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Mosque Illustration */}
        <div className="relative">
          <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8 h-80 flex items-center justify-center">
            {/* Simple Mosque SVG */}
            <svg viewBox="0 0 200 150" className="w-full h-full max-w-sm text-primary/60">
              {/* Main Dome */}
              <circle cx="100" cy="60" r="35" fill="currentColor" opacity="0.8"/>
              {/* Crescent */}
              <path d="M 100 25 Q 105 20 110 25 Q 105 30 100 25" fill="currentColor"/>
              {/* Main Building */}
              <rect x="70" y="60" width="60" height="60" fill="currentColor" opacity="0.6"/>
              {/* Minarets */}
              <rect x="50" y="40" width="8" height="80" fill="currentColor" opacity="0.7"/>
              <rect x="142" y="40" width="8" height="80" fill="currentColor" opacity="0.7"/>
              {/* Minaret Domes */}
              <circle cx="54" cy="40" r="6" fill="currentColor" opacity="0.8"/>
              <circle cx="146" cy="40" r="6" fill="currentColor" opacity="0.8"/>
              {/* Door */}
              <rect x="90" y="90" width="20" height="30" fill="hsl(var(--background))" rx="10"/>
            </svg>
          </div>
        </div>

        {/* Welcome Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Welcome to Our Islamic Center for Muslims
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            As the largest Islamic organization in the United States, we are committed to fostering spiritual growth, community building, and educational excellence. Our center provides a welcoming space for worship, learning, and fellowship for Muslims and those interested in Islamic teachings.
          </p>
          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-3 text-sm">
              <Phone className="h-4 w-4 text-primary" />
              <span>(917) 543-4343</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail className="h-4 w-4 text-primary" />
              <span>info@example.com</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="h-4 w-4 text-primary" />
              <span>25 South Street, New York</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-primary hover:bg-primary/90">
              Learn More
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" className="hover:bg-primary hover:text-primary-foreground">
              Watch Video
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};