import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star } from "lucide-react"

const destinations = [
  {
    name: "Kerala",
    tagline: "God's Own Country",
    image: "https://lp-cms-production.imgix.net/2025-04/shutterstock2454866115.jpg?auto=format,compress&q=72&w=1440&h=810&fit=crop",
    rating: 4.9,
    highlights: ["Backwaters", "Tea Gardens", "Beaches"],
  },
  {
    name: "Rajasthan",
    tagline: "Land of Kings",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/amber-fort-jaipur-rajasthan-1-attr-hero?qlt=82&ts=1742157903972",
    rating: 4.8,
    highlights: ["Forts", "Palaces", "Desert Safari"],
  },
  {
    name: "Goa",
    tagline: "Beach Paradise",
    image: "https://live.staticflickr.com/65535/51539059689_837eaf7763_b.jpg",
    rating: 4.7,
    highlights: ["Beaches", "Nightlife", "Portuguese Heritage"],
  },
  {
    name: "Kashmir",
    tagline: "Heaven on Earth",
    image: "https://brownchinarkashmir.com/wp-content/uploads/2024/01/dal-lake-kashmir_brown_chinar.jpg.webp",
    rating: 4.9,
    highlights: ["Dal Lake", "Gardens", "Skiing"],
  },
  {
    name: "Ladakh",
    tagline: "Land of High Passes",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/00/2f/67/img-20180620-wa0007-largejpg.jpg?w=900&h=500&s=1",
    rating: 4.8,
    highlights: ["Monasteries", "Lakes", "Adventure"],
  },
  {
    name: "Varanasi",
    tagline: "Spiritual Capital",
    image: "https://www.global-gallivanting.com/wp-content/uploads/2016/10/Sunrise-Boat-Ride-on-the-Holy-Ganges-River-1500.jpg",
    rating: 4.7,
    highlights: ["Ghats", "Temples", "Aarti Ceremony"],
  },
]

export function Destinations() {
  return (
    <section id="destinations" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Popular Destinations
          </Badge>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Explore India's Treasures
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            From serene backwaters to majestic mountains, discover the diverse beauty that awaits you across the
            subcontinent.
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((destination) => (
            <Card
              key={destination.name}
              className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-card-foreground">{destination.name}</h3>
                      <p className="text-sm text-muted-foreground">{destination.tagline}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-background/90 px-2 py-1 rounded-full">
                      <Star className="w-4 h-4 text-primary fill-primary" />
                      <span className="text-sm font-medium text-foreground">{destination.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex flex-wrap gap-2">
                  {destination.highlights.map((highlight) => (
                    <Badge key={highlight} variant="outline" className="text-xs">
                      <MapPin className="w-3 h-3 mr-1" />
                      {highlight}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}