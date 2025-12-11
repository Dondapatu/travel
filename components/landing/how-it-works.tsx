import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Search, Bot, Route, Calendar, Download } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Choose Your Destination",
    description: "Enter any Indian city or region you want to explore, and select how many days you have.",
    color: "bg-chart-1",
  },
  {
    icon: Bot,
    title: "AI Analyzes Attractions",
    description: "Our Destination Agent identifies temples, beaches, hills, waterfalls, and hidden gems.",
    color: "bg-chart-2",
  },
  {
    icon: Route,
    title: "Smart Route Planning",
    description: "The Routing Agent optimizes your travel path for minimum travel time and maximum experiences.",
    color: "bg-chart-3",
  },
  {
    icon: Calendar,
    title: "Day-by-Day Itinerary",
    description: "Get a detailed plan with timings, travel durations, entry fees, and local food recommendations.",
    color: "bg-chart-4",
  },
  {
    icon: Download,
    title: "Save & Download",
    description: "Save your trip, edit anytime, and download a beautiful PDF to take with you on your journey.",
    color: "bg-chart-5",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            How It Works
          </Badge>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Your Journey Starts Here
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Our multi-agent AI system works together to create the perfect travel plan tailored to your preferences.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step, index) => (
            <Card key={step.title} className="relative border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                {/* Step Number */}
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>

                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl ${step.color} flex items-center justify-center mb-4`}>
                  <step.icon className="w-7 h-7 text-primary-foreground" />
                </div>

                {/* Content */}
                <h3 className="font-semibold text-lg mb-2 text-card-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Agent Architecture Visual */}
        <div className="mt-20">
          <Card className="border-0 shadow-xl overflow-hidden">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 lg:p-12">
                  <Badge variant="outline" className="mb-4">
                    Multi-Agent Architecture
                  </Badge>
                  <h3 className="font-serif text-2xl lg:text-3xl font-bold mb-4 text-card-foreground">
                    5 AI Agents Working For You
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Our sophisticated multi-agent system collaborates to deliver comprehensive travel plans. Each agent
                    specializes in a specific aspect of travel planning.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Destination Analyzer - Discovers attractions & hidden gems",
                      "Route Optimizer - Plans efficient travel paths",
                      "Day Planner - Creates detailed daily schedules",
                      "Visual Designer - Generates beautiful itinerary views",
                      "Data Manager - Saves & manages your trips",
                    ].map((agent) => (
                      <li key={agent} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                        <span className="text-sm text-card-foreground">{agent}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative h-64 lg:h-auto">
                  <img
                    src="/ai-neural-network-visualization-technology-abstrac.jpg"
                    alt="AI Agent Architecture"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-card to-transparent lg:from-transparent" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
