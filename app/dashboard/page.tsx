"use client"

import { useState } from "react"
import { TripGeneratorForm } from "@/components/dashboard/trip-generator-form"
import { GeneratedPlanView } from "@/components/dashboard/generated-plan-view"
import type { GeneratedPlan } from "@/lib/types"

export default function DashboardPage() {
  const [generatedPlan, setGeneratedPlan] = useState<GeneratedPlan | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  return (
    <div className="max-w-7xl mx-auto">
      {!generatedPlan ? (
        <TripGeneratorForm
          onPlanGenerated={setGeneratedPlan}
          isGenerating={isGenerating}
          setIsGenerating={setIsGenerating}
        />
      ) : (
        <GeneratedPlanView plan={generatedPlan} onReset={() => setGeneratedPlan(null)} />
      )}
    </div>
  )
}
