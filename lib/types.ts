export interface Profile {
  id: string
  email: string | null
  full_name: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface Trip {
  id: string
  user_id: string
  destination: string
  num_days: number
  start_date: string | null
  created_at: string
  updated_at: string
  places?: Place[]
  itineraries?: Itinerary[]
}

export interface Place {
  id: string
  trip_id: string
  name: string
  description: string | null
  category: string | null
  latitude: number | null
  longitude: number | null
  image_url: string | null
  entry_fee: number | null
  best_time: string | null
  visit_duration: number | null
  rating: number | null
  created_at: string
}

export interface Itinerary {
  id: string
  trip_id: string
  day_number: number
  date: string | null
  summary: string | null
  created_at: string
  items?: ItineraryItem[]
}

export interface ItineraryItem {
  id: string
  itinerary_id: string
  place_id: string | null
  start_time: string | null
  end_time: string | null
  activity_type: string | null
  title: string
  description: string | null
  travel_duration: number | null
  travel_distance: number | null
  notes: string | null
  order_index: number
  created_at: string
  place?: Place
}

// AI Agent Types
export interface DestinationAnalysis {
  destination: string
  places: PlaceData[]
  overview: string
  bestTimeToVisit: string
  safetyTips: string[]
  foodRecommendations: string[]
}

export interface PlaceData {
  name: string
  description: string
  category: "temple" | "beach" | "hill_station" | "waterfall" | "cultural" | "adventure" | "monument" | "nature"
  latitude: number
  longitude: number
  entryFee: number | null
  bestTime: string
  visitDuration: number
  rating: number
  imageQuery: string
}

export interface RouteData {
  places: PlaceData[]
  totalDistance: number
  optimizedOrder: number[]
  routes: RouteSegment[]
}

export interface RouteSegment {
  from: string
  to: string
  distance: number
  duration: number
}

export interface DayPlan {
  dayNumber: number
  date?: string
  summary: string
  items: DayItem[]
  totalDistance: number
  estimatedCost: number
}

export interface DayItem {
  startTime: string
  endTime: string
  activityType: "visit" | "travel" | "meal" | "rest"
  title: string
  description: string
  travelDuration?: number
  travelDistance?: number
  notes?: string
  place?: PlaceData
}

export interface GeneratedPlan {
  destination: string
  numDays: number
  analysis: DestinationAnalysis
  route: RouteData
  dayPlans: DayPlan[]
}
