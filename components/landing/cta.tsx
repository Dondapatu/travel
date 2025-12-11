import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, MapPin } from "lucide-react"

export function CTA() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0">
            <img
              src="/india-travel-collage-taj-mahal-kerala-goa-mountain.jpg"
              alt="India travel destinations"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-primary/90" />
          </div>

          {/* Content */}
          <div className="relative z-10 py-16 px-8 lg:py-24 lg:px-16 text-center">
            <div className="w-16 h-16 rounded-full bg-primary-foreground/20 flex items-center justify-center mx-auto mb-6">
              <MapPin className="w-8 h-8 text-primary-foreground" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4 text-balance">
              Ready to Explore India?
            </h2>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8 text-pretty">
              Start planning your dream Indian adventure today. Our AI agents are ready to create a personalized
              itinerary that matches your travel style.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6" asChild>
                <Link href="/auth/sign-up">
                  Start Planning Free
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
                asChild
              >
                <Link href="/auth/login">Login to Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
