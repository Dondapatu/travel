import { generateText } from "ai"
import { groq } from "@ai-sdk/groq"
import type { DestinationAnalysis } from "@/lib/types"
import { parseJsonFromLLM } from "@/lib/utils/parse-json"

export async function analyzeDestination(destination: string, numDays: number): Promise<DestinationAnalysis> {
  const placesNeeded = Math.min(numDays * 3, 15)

  const { text } = await generateText({
    model: groq("llama-3.3-70b-versatile"),
    prompt: `You are an expert India travel guide. Analyze "${destination}" in India.

Generate ${placesNeeded} tourist attractions for a ${numDays}-day trip.

Return ONLY this JSON (no other text):
{"destination":"${destination}","overview":"2-3 sentence overview","bestTimeToVisit":"best months","safetyTips":["tip1","tip2","tip3"],"foodRecommendations":["food1","food2","food3"],"places":[{"name":"Place Name","description":"Short description","category":"temple","latitude":12.34,"longitude":78.90,"entryFee":100,"bestTime":"morning","visitDuration":90,"rating":4.5,"imageQuery":"image description"}]}

Categories: temple, beach, hill_station, waterfall, cultural, adventure, monument, nature
bestTime: morning, afternoon, evening
entryFee: number or null if free
visitDuration: minutes`,
  })

  return parseJsonFromLLM<DestinationAnalysis>(text)
}
