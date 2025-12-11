"use client"

import type React from "react"

import { useEffect, useState, use } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ArrowLeft,
  Download,
  MapPin,
  Clock,
  IndianRupee,
  Calendar,
  Car,
  Utensils,
  Bed,
  Camera,
  Sun,
  Loader2,
  Trash2,
} from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import type { Trip, Itinerary, ItineraryItem, Place } from "@/lib/types"

const categoryIcons: Record<string, React.ReactNode> = {
  temple: <Sun className="w-4 h-4" />,
  beach: <Sun className="w-4 h-4" />,
  hill_station: <MapPin className="w-4 h-4" />,
  waterfall: <MapPin className="w-4 h-4" />,
  cultural: <Camera className="w-4 h-4" />,
  adventure: <MapPin className="w-4 h-4" />,
  monument: <Camera className="w-4 h-4" />,
  nature: <Sun className="w-4 h-4" />,
}

const activityIcons: Record<string, React.ReactNode> = {
  visit: <Camera className="w-4 h-4" />,
  travel: <Car className="w-4 h-4" />,
  meal: <Utensils className="w-4 h-4" />,
  rest: <Bed className="w-4 h-4" />,
}

export default function TripDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [trip, setTrip] = useState<Trip | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isDeleting, setIsDeleting] = useState(false)
  const [activeDay, setActiveDay] = useState("1")

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const response = await fetch(`/api/trips/${id}`)
        if (response.ok) {
          const data = await response.json()
          setTrip(data)
        } else {
          router.push("/dashboard/trips")
        }
      } catch (error) {
        console.error("Error fetching trip:", error)
        router.push("/dashboard/trips")
      } finally {
        setIsLoading(false)
      }
    }

    fetchTrip()
  }, [id, router])

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      const response = await fetch(`/api/trips/${id}`, { method: "DELETE" })
      if (response.ok) {
        router.push("/dashboard/trips")
      }
    } catch (error) {
      console.error("Error deleting trip:", error)
    } finally {
      setIsDeleting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!trip) {
    return null
  }

  const itineraries = trip.itineraries?.sort((a, b) => a.day_number - b.day_number) || []
  const places = trip.places || []

  // Calculate totals
  const totalPlaces = places.length
  const totalCost = places.reduce((sum, p) => sum + (p.entry_fee || 0), 0)

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard/trips">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <div>
            <h1 className="font-serif text-2xl font-bold text-foreground">{trip.destination}</h1>
            <p className="text-muted-foreground">
              {trip.num_days} Day{trip.num_days > 1 ? "s" : ""} Adventure
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="bg-transparent">
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" className="bg-transparent text-destructive hover:text-destructive">
                {isDeleting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Trash2 className="w-4 h-4 mr-2" />}
                Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Trip</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete your {trip.destination} trip? This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} className="bg-destructive text-white">
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-0 shadow-md">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold text-card-foreground">{totalPlaces}</div>
              <div className="text-xs text-muted-foreground">Places to Visit</div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-chart-2/20 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-chart-2" />
            </div>
            <div>
              <div className="text-2xl font-bold text-card-foreground">{trip.num_days}</div>
              <div className="text-xs text-muted-foreground">Days</div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-chart-3/20 flex items-center justify-center">
              <Car className="w-5 h-5 text-chart-3" />
            </div>
            <div>
              <div className="text-2xl font-bold text-card-foreground">{itineraries.length}</div>
              <div className="text-xs text-muted-foreground">Itineraries</div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-chart-4/20 flex items-center justify-center">
              <IndianRupee className="w-5 h-5 text-chart-4" />
            </div>
            <div>
              <div className="text-2xl font-bold text-card-foreground">{totalCost.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">Entry Fees</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Day-wise Itinerary */}
        <div className="lg:col-span-2">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Day-by-Day Itinerary</CardTitle>
            </CardHeader>
            <CardContent>
              {itineraries.length > 0 ? (
                <Tabs value={activeDay} onValueChange={setActiveDay}>
                  <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0 mb-6">
                    {itineraries.map((itinerary) => (
                      <TabsTrigger
                        key={itinerary.day_number}
                        value={itinerary.day_number.toString()}
                        className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                      >
                        Day {itinerary.day_number}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {itineraries.map((itinerary) => (
                    <TabsContent key={itinerary.day_number} value={itinerary.day_number.toString()} className="mt-0">
                      <ItineraryCard itinerary={itinerary} />
                    </TabsContent>
                  ))}
                </Tabs>
              ) : (
                <p className="text-muted-foreground text-center py-8">No itinerary data available</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Places Sidebar */}
        <div>
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">Places to Visit</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {places.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function ItineraryCard({ itinerary }: { itinerary: Itinerary }) {
  const items = itinerary.items?.sort((a, b) => a.order_index - b.order_index) || []

  return (
    <div className="space-y-4">
      {/* Day Summary */}
      {itinerary.summary && (
        <div className="p-4 rounded-lg bg-muted/50">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-foreground">Day {itinerary.day_number}</h4>
          </div>
          <p className="text-sm text-muted-foreground">{itinerary.summary}</p>
        </div>
      )}

      {/* Timeline */}
      <div className="space-y-0">
        {items.map((item, index) => (
          <TimelineItem key={item.id} item={item} isLast={index === items.length - 1} />
        ))}
      </div>
    </div>
  )
}

function TimelineItem({ item, isLast }: { item: ItineraryItem; isLast: boolean }) {
  return (
    <div className="flex gap-4">
      {/* Timeline Line */}
      <div className="flex flex-col items-center">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center ${
            item.activity_type === "visit"
              ? "bg-primary/10 text-primary"
              : item.activity_type === "travel"
                ? "bg-chart-3/20 text-chart-3"
                : item.activity_type === "meal"
                  ? "bg-chart-4/20 text-chart-4"
                  : "bg-muted text-muted-foreground"
          }`}
        >
          {activityIcons[item.activity_type || "visit"] || <MapPin className="w-4 h-4" />}
        </div>
        {!isLast && <div className="w-0.5 flex-1 bg-border my-2" />}
      </div>

      {/* Content */}
      <div className={`flex-1 pb-6 ${isLast ? "pb-0" : ""}`}>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-muted-foreground">
                {item.start_time} - {item.end_time}
              </span>
              {item.travel_duration && (
                <Badge variant="outline" className="text-xs">
                  <Clock className="w-3 h-3 mr-1" />
                  {item.travel_duration} min
                </Badge>
              )}
            </div>
            <h5 className="font-medium text-foreground">{item.title}</h5>
            {item.description && <p className="text-sm text-muted-foreground mt-1">{item.description}</p>}
            {item.notes && <p className="text-xs text-muted-foreground mt-2 italic">{item.notes}</p>}
          </div>
          {item.place && (
            <Badge variant="secondary" className="shrink-0">
              {categoryIcons[item.place.category || ""] || <MapPin className="w-3 h-3 mr-1" />}
              {item.place.category}
            </Badge>
          )}
        </div>
      </div>
    </div>
  )
}

function PlaceCard({ place }: { place: Place }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
      <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
        <img
          src={`/.jpg?height=40&width=40&query=${place.name} ${place.category} India`}
          alt={place.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h5 className="font-medium text-sm text-foreground truncate">{place.name}</h5>
        <div className="flex items-center gap-2 mt-1">
          <Badge variant="outline" className="text-xs">
            {place.category}
          </Badge>
          {place.entry_fee ? (
            <span className="text-xs text-muted-foreground">Rs. {place.entry_fee}</span>
          ) : (
            <span className="text-xs text-muted-foreground">Free</span>
          )}
        </div>
      </div>
    </div>
  )
}
