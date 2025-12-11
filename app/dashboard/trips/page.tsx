"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar" // Added Avatar
import { MapPin, Calendar, Trash2, Eye, Loader2, FolderOpen, PlusCircle } from "lucide-react"
import type { Trip } from "@/lib/types"

// New: Destination Avatar Component
function DestinationAvatar({ destination }: { destination: string }) {
  // Generate initials from destination name
  const words = destination.trim().split(/\s+/)
  let initials = ""
  
  if (words.length >= 2) {
    initials = (words[0][0] + words[words.length - 1][0]).toUpperCase()
  } else if (words.length === 1 && words[0].length > 0) {
    initials = words[0].slice(0, 2).toUpperCase() // First 2 letters if single word
  } else {
    initials = "??"
  }

  // Simple hash-based color (consistent for same destination)
  const colors = [
    "bg-red-500",
    "bg-blue-500",
    "bg-green-500",
    "bg-purple-500",
    "bg-yellow-500",
    "bg-pink-500",
    "bg-indigo-500",
    "bg-teal-500",
  ]
  const colorIndex = destination.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length
  const bgColor = colors[colorIndex]

  return (
    <Avatar className="w-full h-40">
      <AvatarFallback className={`${bgColor} text-white text-4xl font-bold`}>
        {initials}
      </AvatarFallback>
    </Avatar>
  )
}

export default function SavedTripsPage() {
  const [trips, setTrips] = useState<Trip[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  useEffect(() => {
    fetchTrips()
  }, [])

  const fetchTrips = async () => {
    try {
      const response = await fetch("/api/trips")
      if (response.ok) {
        const data = await response.json()
        setTrips(data)
      }
    } catch (error) {
      console.error("Error fetching trips:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    try {
      const response = await fetch(`/api/trips/${id}`, { method: "DELETE" })
      if (response.ok) {
        setTrips(trips.filter((t) => t.id !== id))
      }
    } catch (error) {
      console.error("Error deleting trip:", error)
    } finally {
      setDeletingId(null)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  if (trips.length === 0) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="border-0 shadow-lg">
          <CardContent className="py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <FolderOpen className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-card-foreground mb-2">No Saved Trips</h3>
            <p className="text-muted-foreground mb-6">
              You haven&apos;t saved any trips yet. Create your first AI-powered travel plan!
            </p>
            <Button asChild>
              <Link href="/dashboard">
                <PlusCircle className="w-4 h-4 mr-2" />
                Create New Trip
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-serif font-bold text-foreground">Your Trips</h2>
          <p className="text-muted-foreground">
            {trips.length} saved trip{trips.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard">
            <PlusCircle className="w-4 h-4 mr-2" />
            New Trip
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trips.map((trip) => (
          <TripCard key={trip.id} trip={trip} onDelete={handleDelete} isDeleting={deletingId === trip.id} />
        ))}
      </div>
    </div>
  )
}

function TripCard({
  trip,
  onDelete,
  isDeleting,
}: {
  trip: Trip
  onDelete: (id: string) => void
  isDeleting: boolean
}) {
  const placesCount = trip.places?.length || 0
  const createdDate = new Date(trip.created_at).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })

  return (
    <Card className="border-0 shadow-lg overflow-hidden group">
      {/* Dynamic Avatar based on destination initials */}
      <div className="relative">
        <DestinationAvatar destination={trip.destination} />
        <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-serif text-2xl font-bold text-card-foreground drop-shadow-md">
            {trip.destination}
          </h3>
          <p className="text-sm text-card-foreground/80 drop-shadow">Created {createdDate}</p>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="flex items-center gap-4 mb-4">
          <Badge variant="secondary" className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {trip.num_days} Days
          </Badge>
          <Badge variant="outline" className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {placesCount} Places
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Button asChild variant="default" size="sm" className="flex-1">
            <Link href={`/dashboard/trips/${trip.id}`}>
              <Eye className="w-4 h-4 mr-2" />
              View
            </Link>
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" size="sm" className="bg-transparent" disabled={isDeleting}>
                {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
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
                <AlertDialogAction onClick={() => onDelete(trip.id)} className="bg-destructive text-white">
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardContent>
    </Card>
  )
}