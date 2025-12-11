"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, Sparkles, Loader2, Bot } from "lucide-react"
import type { GeneratedPlan } from "@/lib/types"

const popularDestinations = [
  "Kerala",
  "Rajasthan",
  "Goa",
  "Kashmir",
  "Ladakh",
  "Varanasi",
  "Agra",
  "Jaipur",
  "Mumbai",
  "Delhi",
  "Kolkata",
  "Chennai",
  "Darjeeling",
  "Shimla",
  "Manali",
  "Rishikesh",
  "Udaipur",
  "Munnar",
  "Ooty",
  "Andaman",
]

interface TripGeneratorFormProps {
  onPlanGenerated: (plan: GeneratedPlan) => void
  isGenerating: boolean
  setIsGenerating: (value: boolean) => void
}

export function TripGeneratorForm({ onPlanGenerated, isGenerating, setIsGenerating }: TripGeneratorFormProps) {
  const [destination, setDestination] = useState("")
  const [numDays, setNumDays] = useState("3")
  const [currentAgent, setCurrentAgent] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!destination.trim()) {
      setError("Please enter a destination")
      return
    }

    setError(null)
    setIsGenerating(true)

    try {
      // Simulate agent progression
      const agents = ["Destination Analyzer", "Route Optimizer", "Day Planner", "Visual Designer", "Data Manager"]

      for (const agent of agents) {
        setCurrentAgent(agent)
        await new Promise((resolve) => setTimeout(resolve, 1500))
      }

      // Call the API
      const response = await fetch("/api/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ destination: destination.trim(), numDays: Number.parseInt(numDays) }),
      })

      if (!response.ok) {
        throw new Error("Failed to generate plan")
      }

      const plan = await response.json()
      onPlanGenerated(plan)
    } catch {
      setError("Failed to generate plan. Please try again.")
    } finally {
      setIsGenerating(false)
      setCurrentAgent(null)
    }
  }

  return (
    <div className="space-y-8">
      {/* Hero Card */}
      <Card className="border-0 shadow-xl overflow-hidden">
        <div className="relative h-48 md:h-64">
          <img
            src="https://static.toiimg.com/photo/msid-71790803,width-96,height-65.cms"
            alt="Beautiful illustrated map of India highlighting famous monuments and tourist destinations"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-card-foreground mb-2">
              Plan Your Dream India Trip
            </h2>
            <p className="text-muted-foreground">
              Let our AI agents create a personalized day-by-day itinerary for your adventure.
            </p>
          </div>
        </div>
      </Card>

      {/* Generator Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Generate Your Itinerary
              </CardTitle>
              <CardDescription>Enter your destination and trip duration to get started</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="destination">Destination</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="destination"
                      placeholder="Enter city or region (e.g., Kerala, Rajasthan)"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="pl-10"
                      disabled={isGenerating}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="numDays">Number of Days</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground z-10" />
                    <Select value={numDays} onValueChange={setNumDays} disabled={isGenerating}>
                      <SelectTrigger className="pl-10">
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6, 7, 10, 14].map((day) => (
                          <SelectItem key={day} value={day.toString()}>
                            {day} {day === 1 ? "Day" : "Days"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {error && <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">{error}</div>}

                <Button type="submit" className="w-full" size="lg" disabled={isGenerating}>
                  {isGenerating ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Generating Plan...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-5 w-5" />
                      Generate My Plan
                    </>
                  )}
                </Button>
              </form>

              {/* Popular Destinations */}
              <div className="mt-6 pt-6 border-t border-border">
                <Label className="text-sm text-muted-foreground mb-3 block">Popular Destinations</Label>
                <div className="flex flex-wrap gap-2">
                  {popularDestinations.slice(0, 10).map((dest) => (
                    <Badge
                      key={dest}
                      variant="outline"
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                      onClick={() => !isGenerating && setDestination(dest)}
                    >
                      {dest}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Agent Status */}
        <div>
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Bot className="w-5 h-5 text-primary" />
                AI Agents
              </CardTitle>
              <CardDescription>Our multi-agent system at work</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Destination Analyzer", desc: "Finds attractions" },
                  { name: "Route Optimizer", desc: "Plans travel paths" },
                  { name: "Day Planner", desc: "Creates schedules" },
                  { name: "Visual Designer", desc: "Builds itinerary" },
                  { name: "Data Manager", desc: "Saves your trip" },
                ].map((agent, index) => {
                  const isActive = currentAgent === agent.name
                  const isPast =
                    currentAgent &&
                    [
                      "Destination Analyzer",
                      "Route Optimizer",
                      "Day Planner",
                      "Visual Designer",
                      "Data Manager",
                    ].indexOf(currentAgent) > index

                  return (
                    <div
                      key={agent.name}
                      className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                        isActive ? "bg-primary/10 border border-primary/20" : isPast ? "bg-muted/50" : "bg-muted/30"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : isPast
                              ? "bg-primary/50 text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {isActive ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : isPast ? (
                          <span className="text-xs">&#10003;</span>
                        ) : (
                          <span className="text-xs">{index + 1}</span>
                        )}
                      </div>
                      <div>
                        <div className={`text-sm font-medium ${isActive ? "text-primary" : "text-foreground"}`}>
                          {agent.name}
                        </div>
                        <div className="text-xs text-muted-foreground">{agent.desc}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}