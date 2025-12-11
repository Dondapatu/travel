import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import type { GeneratedPlan } from "@/lib/types"

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const plan: GeneratedPlan = await request.json()

    // Create the trip
    const { data: trip, error: tripError } = await supabase
      .from("trips")
      .insert({
        user_id: user.id,
        destination: plan.destination,
        num_days: plan.numDays,
      })
      .select()
      .single()

    if (tripError) throw tripError

    // Insert places
    const placesData = plan.analysis.places.map((place) => ({
      trip_id: trip.id,
      name: place.name,
      description: place.description,
      category: place.category,
      latitude: place.latitude,
      longitude: place.longitude,
      entry_fee: place.entryFee,
      best_time: place.bestTime,
      visit_duration: place.visitDuration,
      rating: place.rating,
    }))

    const { data: places, error: placesError } = await supabase.from("places").insert(placesData).select()

    if (placesError) throw placesError

    // Create a map of place names to IDs
    const placeMap = new Map(places.map((p) => [p.name, p.id]))

    // Insert itineraries and items
    for (const dayPlan of plan.dayPlans) {
      const { data: itinerary, error: itineraryError } = await supabase
        .from("itineraries")
        .insert({
          trip_id: trip.id,
          day_number: dayPlan.dayNumber,
          summary: dayPlan.summary,
        })
        .select()
        .single()

      if (itineraryError) throw itineraryError

      // Insert itinerary items
      const itemsData = dayPlan.items.map((item, index) => ({
        itinerary_id: itinerary.id,
        place_id: item.place ? placeMap.get(item.place.name) : null,
        start_time: item.startTime,
        end_time: item.endTime,
        activity_type: item.activityType,
        title: item.title,
        description: item.description,
        travel_duration: item.travelDuration,
        travel_distance: item.travelDistance,
        notes: item.notes,
        order_index: index,
      }))

      const { error: itemsError } = await supabase.from("itinerary_items").insert(itemsData)

      if (itemsError) throw itemsError
    }

    return NextResponse.json({ tripId: trip.id })
  } catch (error) {
    console.error("Error saving trip:", error)
    return NextResponse.json({ error: "Failed to save trip" }, { status: 500 })
  }
}

export async function GET() {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { data: trips, error } = await supabase
      .from("trips")
      .select(`
        *,
        places (*),
        itineraries (
          *,
          itinerary_items (*)
        )
      `)
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })

    if (error) throw error

    return NextResponse.json(trips)
  } catch (error) {
    console.error("Error fetching trips:", error)
    return NextResponse.json({ error: "Failed to fetch trips" }, { status: 500 })
  }
}
