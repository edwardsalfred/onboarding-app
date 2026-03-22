
'use client'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const deliverables = [
  { name: "Website Mockup", status: "Approved" },
  { name: "Logo Design", status: "In Review" },
  { name: "Brand Guidelines", status: "In Progress" },
]

export function DeliverablesStatus() {
  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm mt-4">
      <div className="p-6">
        <h3 className="tracking-tight text-sm font-medium text-muted-foreground mb-4">Deliverables Status</h3>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Deliverable</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {deliverables.map((deliverable, index) => (
              <TableRow key={index}>
                <TableCell>{deliverable.name}</TableCell>
                <TableCell>{deliverable.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
