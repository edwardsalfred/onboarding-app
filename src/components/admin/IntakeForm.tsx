'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function IntakeForm() {
  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
      <div className="p-6">
        <h3 className="tracking-tight text-sm font-medium text-muted-foreground mb-4">Client Intake Form</h3>
        <div className="space-y-4">
          <div>
            <label htmlFor="projectName" className="text-sm font-medium">Project Name</label>
            <Input id="projectName" placeholder="e.g., New Website Design" />
          </div>
          <div>
            <label htmlFor="projectGoals" className="text-sm font-medium">Project Goals</label>
            <Textarea id="projectGoals" placeholder="What are the main goals of this project?" />
          </div>
          <div>
            <label htmlFor="budget" className="text-sm font-medium">Budget</label>
            <Input id="budget" type="number" placeholder="e.g., 5000" />
          </div>
          <Button>Submit Intake Form</Button>
        </div>
      </div>
    </div>
  )
}
