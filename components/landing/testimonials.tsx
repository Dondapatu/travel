import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    avatar: "Indian woman professional headshot smiling",
    rating: 5,
    text: "The AI planned our Kerala trip perfectly! Every temple, every backwater cruise was timed to perfection. We didn't waste a single moment.",
    trip: "Kerala - 7 Days",
  },
  {
    name: "Rahul Verma",
    location: "Delhi",
    avatar: "Indian man casual portrait friendly",
    rating: 5,
    text: "I was skeptical about AI travel planning, but Bharat Yatra exceeded expectations. The Ladakh itinerary included spots I never knew existed!",
    trip: "Ladakh - 10 Days",
  },
  {
    name: "Ananya Patel",
    location: "Bangalore",
    avatar: "Young Indian woman traveler adventure",
    rating: 5,
    text: "As a solo traveler, having a detailed day-by-day plan with safety tips made my Rajasthan trip so much more comfortable and enjoyable.",
    trip: "Rajasthan - 5 Days",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Testimonials
          </Badge>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">Travelers Love Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Join thousands of happy travelers who discovered India with our AI-powered planning.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-0 shadow-lg">
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Quote className="w-5 h-5 text-primary" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-card-foreground mb-6 leading-relaxed">{testimonial.text}</p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <img
                    src={`/.jpg?height=48&width=48&query=${testimonial.avatar}`}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium text-card-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                  </div>
                </div>

                {/* Trip Badge */}
                <Badge variant="outline" className="mt-4">
                  {testimonial.trip}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
