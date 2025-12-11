"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ArrowLeft,
  Save,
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
  Check,
  FileJson,
} from "lucide-react"
import { jsPDF } from "jspdf"
import html2canvas from "html2canvas-pro"
import type { GeneratedPlan, DayPlan, DayItem } from "@/lib/types"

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

interface GeneratedPlanViewProps {
  plan: GeneratedPlan
  onReset: () => void
}

export function GeneratedPlanView({ plan, onReset }: GeneratedPlanViewProps) {
  const [isSaving, setIsSaving] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [activeDay, setActiveDay] = useState("1")
  const [isDownloadingPDF, setIsDownloadingPDF] = useState(false)
  const printRef = useRef<HTMLDivElement>(null)

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const response = await fetch("/api/trips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(plan),
      })
      if (!response.ok) throw new Error("Failed to save")
      setIsSaved(true)
    } catch (error) {
      console.error("Failed to save trip:", error)
    } finally {
      setIsSaving(false)
    }
  }

  const handleDownloadJSON = () => {
    const dataStr = JSON.stringify(plan, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${plan.destination.replace(/[^a-zA-Z0-9]/g, "_")}_Trip_Data.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleDownloadPDF = async () => {
    if (!printRef.current) return

    setIsDownloadingPDF(true)
    try {
      // Temporarily make the hidden print area visible and properly sized for capture
      const el = printRef.current
      const originalStyle = el.style.cssText
      el.style.position = "absolute"
      el.style.left = "0"
      el.style.top = "0"
      el.style.width = "210mm"
      el.style.minHeight = "297mm"
      el.style.visibility = "visible"
      el.style.opacity = "1"
      el.style.pointerEvents = "none"
      el.style.backgroundColor = "#ffffff"

      await new Promise(resolve => setTimeout(resolve, 100)) // Ensure layout updates

      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
      })

      const imgData = canvas.toDataURL("image/png")
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4",
      })

      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()
      const imgWidth = pageWidth - 60
      const imgHeight = (canvas.height * imgWidth) / canvas.width

      let heightLeft = imgHeight
      let position = 40

      pdf.addImage(imgData, "PNG", 30, position, imgWidth, imgHeight)
      heightLeft -= pageHeight - 80

      while (heightLeft > 0) {
        position = heightLeft - imgHeight + 40
        pdf.addPage()
        pdf.addImage(imgData, "PNG", 30, position, imgWidth, imgHeight)
        heightLeft -= pageHeight - 80
      }

      pdf.save(`${plan.destination.replace(/[^a-zA-Z0-9]/g, "_")}_Trip_Plan.pdf`)

      // Restore original hidden state
      el.style.cssText = originalStyle
    } catch (error) {
      console.error("PDF generation failed:", error)
      alert("Failed to generate PDF. Please try again.")
    } finally {
      setIsDownloadingPDF(false)
    }
  }

  const totalDistance = plan.dayPlans.reduce((sum, day) => sum + day.totalDistance, 0)
  const totalCost = plan.dayPlans.reduce((sum, day) => sum + day.estimatedCost, 0)

  return (
    <>
      {/* Hidden Printable Content - NEVER visible on screen */}
      <div
        ref={printRef}
        className="fixed -left-full -top-full w-[210mm] bg-white p-12 text-black font-sans invisible opacity-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="space-y-10 max-w-5xl mx-auto">
          <div className="text-center border-b-4 border-blue-600 pb-6">
            <h1 className="text-5xl font-bold">{plan.destination} Trip Plan</h1>
            <p className="text-2xl mt-2 text-gray-700">{plan.numDays} Day Adventure</p>
          </div>

          <div className="grid grid-cols-4 gap-6 text-center">
            <div className="border rounded-lg p-4 bg-gray-50">
              <div className="text-4xl font-bold text-blue-600">{plan.analysis.places.length}</div>
              <div className="text-lg text-gray-600">Places to Visit</div>
            </div>
            <div className="border rounded-lg p-4 bg-gray-50">
              <div className="text-4xl font-bold text-blue-600">{plan.numDays}</div>
              <div className="text-lg text-gray-600">Total Days</div>
            </div>
            <div className="border rounded-lg p-4 bg-gray-50">
              <div className="text-4xl font-bold text-blue-600">{Math.round(totalDistance)} km</div>
              <div className="text-lg text-gray-600">Total Distance</div>
            </div>
            <div className="border rounded-lg p-4 bg-gray-50">
              <div className="text-4xl font-bold text-blue-600">₹{totalCost.toLocaleString()}</div>
              <div className="text-lg text-gray-600">Estimated Cost</div>
            </div>
          </div>

          <div className="space-y-12">
            <h2 className="text-3xl font-bold border-b-2 border-gray-300 pb-2">Detailed Itinerary</h2>
            {plan.dayPlans.map((day) => (
              <div key={day.dayNumber} className="border-l-4 border-blue-600 pl-6">
                <h3 className="text-2xl font-bold mb-3">Day {day.dayNumber}</h3>
                <p className="text-lg italic text-gray-700 mb-4">{day.summary}</p>
                <div className="bg-gray-50 p-4 rounded mb-4">
                  <p className="font-medium">Daily Summary:</p>
                  <p>Distance: {Math.round(day.totalDistance)} km</p>
                  <p>Estimated Cost: ₹{day.estimatedCost.toLocaleString()}</p>
                </div>

                <div className="space-y-6">
                  {day.items.map((item, idx) => (
                    <div key={idx} className="border-b pb-4 last:border-0">
                      <div className="flex justify-between items-start">
                        <div className="font-semibold text-lg">{item.title}</div>
                        <div className="text-sm text-gray-600">
                          {item.startTime} - {item.endTime}
                          {item.travelDuration && ` • ${item.travelDuration} min travel`}
                        </div>
                      </div>
                      <p className="mt-2 text-gray-800">{item.description}</p>
                      {item.notes && <p className="mt-2 text-sm italic text-gray-600">Note: {item.notes}</p>}
                      {item.place && (
                        <p className="mt-2 text-sm">
                          <strong>Category:</strong> {item.place.category.charAt(0).toUpperCase() + item.place.category.slice(1)}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-8 mt-12">
            <h2 className="text-3xl font-bold border-b-2 border-gray-300 pb-2">Trip Overview & Recommendations</h2>
            <div>
              <h3 className="text-xl font-semibold mb-2">Best Time to Visit</h3>
              <p className="text-lg">{plan.analysis.bestTimeToVisit}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">About {plan.destination}</h3>
              <p className="text-lg leading-relaxed">{plan.analysis.overview}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Safety Tips</h3>
              <ul className="list-disc pl-8 space-y-2 text-lg">
                {plan.analysis.safetyTips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Must-Try Foods</h3>
              <ul className="list-disc pl-8 space-y-2 text-lg">
                {plan.analysis.foodRecommendations.map((food, i) => (
                  <li key={i}>{food}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">All Places Covered</h3>
              <div className="columns-3 gap-6">
                {plan.analysis.places.map((place, i) => (
                  <div key={i} className="mb-3 break-inside-avoid">
                    • {place.name} ({place.category})
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center text-sm text-gray-500 mt-16 pt-8 border-t">
            Generated on {new Date().toLocaleDateString()} • Your personalized India trip by AI
          </div>
        </div>
      </div>

      {/* Visible Dashboard UI - This is what users see */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={onReset}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="font-serif text-2xl font-bold text-foreground">{plan.destination}</h1>
              <p className="text-muted-foreground">
                {plan.numDays} Day{plan.numDays > 1 ? "s" : ""} Adventure
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={handleDownloadPDF}
              disabled={isDownloadingPDF}
            >
              {isDownloadingPDF ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating PDF...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </>
              )}
            </Button>
            <Button variant="outline" onClick={handleDownloadJSON}>
              <FileJson className="w-4 h-4 mr-2" />
              Download JSON Data
            </Button>
            <Button onClick={handleSave} disabled={isSaving || isSaved}>
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : isSaved ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Saved
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Trip
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="border-0 shadow-md">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-card-foreground">{plan.analysis.places.length}</div>
                <div className="text-xs text-muted-foreground">Places to Visit</div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-md">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-card-foreground">{plan.numDays}</div>
                <div className="text-xs text-muted-foreground">Days</div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-md">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Car className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-card-foreground">{Math.round(totalDistance)}</div>
                <div className="text-xs text-muted-foreground">km Total</div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-md">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <IndianRupee className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-card-foreground">{totalCost.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">Est. Cost</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Day-by-Day Itinerary</CardTitle>
                <CardDescription>Your complete travel schedule</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={activeDay} onValueChange={setActiveDay}>
                  <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0 mb-6">
                    {plan.dayPlans.map((day) => (
                      <TabsTrigger
                        key={day.dayNumber}
                        value={day.dayNumber.toString()}
                        className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                      >
                        Day {day.dayNumber}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {plan.dayPlans.map((day) => (
                    <TabsContent key={day.dayNumber} value={day.dayNumber.toString()} className="mt-0">
                      <DayPlanCard day={day} />
                    </TabsContent>
                  ))}
                </Tabs>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg">Trip Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm font-medium text-muted-foreground mb-2">Best Time to Visit</div>
                  <p className="text-sm text-card-foreground">{plan.analysis.bestTimeToVisit}</p>
                </div>
                <div>
                  <div className="text-sm font-medium text-muted-foreground mb-2">About</div>
                  <p className="text-sm text-card-foreground leading-relaxed">{plan.analysis.overview}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
 facilities<CardTitle className="text-lg">Safety Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {plan.analysis.safetyTips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-card-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg">Must-Try Food</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {plan.analysis.foodRecommendations.map((food, i) => (
                    <Badge key={i} variant="secondary">
                      <Utensils className="w-3 h-3 mr-1" />
                      {food}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  )
}

function DayPlanCard({ day }: { day: DayPlan }) {
  return (
    <div className="space-y-4">
      <div className="p-4 rounded-lg bg-muted/50">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-medium text-foreground">Day {day.dayNumber}</h4>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Car className="w-4 h-4" />
              {Math.round(day.totalDistance)} km
            </span>
            <span className="flex items-center gap-1">
              <IndianRupee className="w-4 h-4" />
              {day.estimatedCost.toLocaleString()}
            </span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{day.summary}</p>
      </div>

      <div className="space-y-0">
        {day.items.map((item, index) => (
          <TimelineItem key={index} item={item} isLast={index === day.items.length - 1} />
        ))}
      </div>
    </div>
  )
}

function TimelineItem({ item, isLast }: { item: DayItem; isLast: boolean }) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center ${
            item.activityType === "visit"
              ? "bg-primary/10 text-primary"
              : item.activityType === "travel"
                ? "bg-chart-3/20 text-chart-3"
                : item.activityType === "meal"
                  ? "bg-chart-4/20 text-chart-4"
                  : "bg-muted text-muted-foreground"
          }`}
        >
          {activityIcons[item.activityType] || <MapPin className="w-4 h-4" />}
        </div>
        {!isLast && <div className="w-0.5 flex-1 bg-border my-2" />}
      </div>

      <div className={`flex-1 pb-6 ${isLast ? "pb-0" : ""}`}>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-muted-foreground">
                {item.startTime} - {item.endTime}
              </span>
              {item.travelDuration && (
                <Badge variant="outline" className="text-xs">
                  <Clock className="w-3 h-3 mr-1" />
                  {item.travelDuration} min travel
                </Badge>
              )}
            </div>
            <h5 className="font-medium text-foreground">{item.title}</h5>
            <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
            {item.notes && <p className="text-xs text-muted-foreground mt-2 italic">{item.notes}</p>}
          </div>
          {item.place && (
            <Badge variant="secondary" className="shrink-0">
              {categoryIcons[item.place.category] || <MapPin className="w-3 h-3 mr-1" />}
              {item.place.category}
            </Badge>
          )}
        </div>
      </div>
    </div>
  )
}