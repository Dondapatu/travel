import { generateText } from "ai"
import { groq } from "@ai-sdk/groq"
import type { RouteData, DayPlan } from "@/lib/types"
import { parseJsonFromLLM } from "@/lib/utils/parse-json"

export async function createDayPlans(route: RouteData, numDays: number): Promise<DayPlan[]> {
  const placesInfo = route.places.map((p, i) => `${i}:${p.name}(${p.visitDuration}min)`).join(";")

  const { text } = await generateText({
    model: groq("llama-3.3-70b-versatile"),
    prompt: `Create ${numDays}-day India travel itinerary using these places:
${placesInfo}
Order: ${route.optimizedOrder.join(",")}

Return ONLY this JSON:
{"dayPlans":[{"dayNumber":1,"summary":"Day summary","items":[{"startTime":"09:00","endTime":"11:00","activityType":"visit","title":"Place Name","description":"What to do","placeIndex":0,"notes":"Tips"}],"totalDistance":45,"estimatedCost":1500}]}

activityType: visit, travel, meal, or rest
Include breakfast(8:00), lunch(12:30), dinner(19:00)
placeIndex: only for visit type (from places list)
Day: 8AM-9PM`,
  })

  const parsed = parseJsonFromLLM<{ dayPlans: any[] }>(text)

  // Map place indices back to actual place data
  const dayPlans: DayPlan[] = parsed.dayPlans.map((day: any) => ({
    ...day,
    items: day.items.map((item: any) => ({
      ...item,
      place: item.placeIndex !== undefined ? route.places[item.placeIndex] : undefined,
    })),
  }))

  return dayPlans
}
