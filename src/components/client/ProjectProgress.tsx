
'use client'

export function ProjectProgress() {
  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
      <div className="p-6">
        <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Project Progress</h3>
        <div className="text-2xl font-bold mt-2">60%</div>
        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4">
          <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: "60%" }}></div>
        </div>
        <p className="text-xs text-muted-foreground mt-2">3 of 5 milestones completed</p>
      </div>
    </div>
  )
}
