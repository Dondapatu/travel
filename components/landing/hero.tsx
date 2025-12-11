// components/Hero.tsx
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, MapPin, Calendar } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image using next/image with fill */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          <Image
            src="/taj-mahal-at-sunrise-golden-hour-beautiful-india-l.jpg"
            alt="Taj Mahal at sunrise"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Travel Planning</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance">
            Discover the Magic of <span className="text-primary">Incredible India</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl text-pretty">
            Let our intelligent AI agents craft your perfect Indian adventure. From Kerala's backwaters to Kashmir's
            valleys, experience personalized day-by-day itineraries tailored just for you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button size="lg" className="text-lg px-8 py-6" asChild>
              <Link href="/auth/sign-up">
                Plan Your Trip
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent" asChild>
              <Link href="/#how-it-works">See How It Works</Link>
            </Button>
          </div>

          <div className="flex flex-wrap gap-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">500+</div>
                <div className="text-sm text-muted-foreground">Destinations</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">10,000+</div>
                <div className="text-sm text-muted-foreground">Trips Planned</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">5 AI</div>
                <div className="text-sm text-muted-foreground">Expert Agents</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating destination cards */}
      <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 z-10">
        <div className="flex flex-col gap-4">
          {/* Use explicit filenames from public/ */}
          <DestinationCard name="Kerala" imagePath="Kerala.jpg" delay="0s" />
          <DestinationCard name="Ladakh" imagePath="Ladakh.jpg" delay="0.2s" />
          <DestinationCard name="Goa" imagePath="Goa.jpg" delay="0.4s" />
        </div>
      </div>
    </section>
  );
}

function DestinationCard({ name, imagePath, delay }: { name: string; imagePath: string; delay: string }) {
  return (
    <div className="w-48 rounded-xl overflow-hidden shadow-xl animate-float bg-card" style={{ animationDelay: delay }}>
      <div className="relative w-full h-24">
        <Image src={`/${imagePath}`} alt={name} fill className="object-cover" />
      </div>
      <div className="p-3">
        <div className="font-medium text-card-foreground">{name}</div>
        <div className="text-xs text-muted-foreground">Explore now</div>
      </div>
    </div>
  );
}
