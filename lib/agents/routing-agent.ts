import { generateText } from "ai"
import { groq } from "@ai-sdk/groq"
import type { PlaceData, RouteData } from "@/lib/types"
import { parseJsonFromLLM } from "@/lib/utils/parse-json"

export async function optimizeRoute(places: PlaceData[]): Promise<RouteData> {
  const placesList = places.map((p, i) => `${i}:${p.name}(${p.latitude},${p.longitude})`).join(";")

  const { text } = await generateText({
    model: groq("llama-3.3-70b-versatile"),
    prompt: `Optimize travel route for these ${places.length} places in India:
${placesList}

Return ONLY this JSON (no other text):
{"optimizedOrder":[0,1,2],"routes":[{"from":"Place1","to":"Place2","distance":15.5,"duration":45}],"totalDistance":120.5}

optimizedOrder: place indices in best order
routes: segments with distance(km) and duration(minutes)
totalDistance: total km`,
  })

  const parsed = parseJsonFromLLM<{ optimizedOrder: number[]; routes: any[]; totalDistance: number }>(text)

  return {
    places,
    ...parsed,
  }
}
