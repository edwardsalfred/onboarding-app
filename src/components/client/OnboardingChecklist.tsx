'use client'

import { Checkbox } from "@/components/ui/checkbox"

const checklistItems = [
  { id: "1", label: "Complete intake form", checked: true },
  { id: "2", label: "Schedule kickoff meeting", checked: false },
  { id: "3", label: "Upload brand assets", checked: false },
]

export function OnboardingChecklist() {
  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm mt-4">
      <div className="p-6">
        <h3 className="tracking-tight text-sm font-medium text-muted-foreground mb-4">Onboarding Checklist</h3>
        <div className="space-y-4">
          {checklistItems.map((item) => (
            <div key={item.id} className="flex items-center space-x-2">
              <Checkbox id={item.id} checked={item.checked} />
              <label htmlFor={item.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                {item.label}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
