import { NextResponse } from "next/server"
import { generateTravelPlan } from "@/lib/agents"

export async function POST(request: Request) {
  try {
    const { destination, numDays } = await request.json()

    if (!destination || !numDays) {
      return NextResponse.json({ error: "Destination and numDays are required" }, { status: 400 })
    }

    if (numDays < 1 || numDays > 14) {
      return NextResponse.json({ error: "Number of days must be between 1 and 14" }, { status: 400 })
    }

    // Generate the travel plan using multi-agent system
    const plan = await generateTravelPlan(destination, numDays)

    return NextResponse.json(plan)
  } catch (error) {
    console.error("Error generating plan:", error)
    return NextResponse.json({ error: "Failed to generate travel plan" }, { status: 500 })
  }
}
