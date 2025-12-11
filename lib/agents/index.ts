import { analyzeDestination } from "./destination-agent"
import { optimizeRoute } from "./routing-agent"
import { createDayPlans } from "./day-planner-agent"
import type { GeneratedPlan } from "@/lib/types"

export async function generateTravelPlan(destination: string, numDays: number): Promise<GeneratedPlan> {
  // Agent 1: Analyze destination and get attractions
  const analysis = await analyzeDestination(destination, numDays)

  // Agent 2: Optimize the route
  const route = await optimizeRoute(analysis.places)

  // Agent 3: Create day-wise plans
  const dayPlans = await createDayPlans(route, numDays)

  // Combine all agent outputs
  return {
    destination: analysis.destination,
    numDays,
    analysis,
    route,
    dayPlans,
  }
}

export { analyzeDestination, optimizeRoute, createDayPlans }
