'use client'

import { ContactsTable } from "@/components/admin/ContactsTable";
import { CrmPipeline } from "@/components/admin/CrmPipeline";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function CrmPage() {
  const [view, setView] = useState("table");

  return (
    <div className="flex flex-col flex-1">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black">
          CRM
        </h1>
        <div>
          <Button
            variant={view === "table" ? "default" : "outline"}
            onClick={() => setView("table")}
            className="mr-2"
          >
            Table
          </Button>
          <Button
            variant={view === "pipeline" ? "default" : "outline"}
            onClick={() => setView("pipeline")}
          >
            Pipeline
          </Button>
        </div>
      </div>
      {view === "table" ? <ContactsTable /> : <CrmPipeline />}
    </div>
  );
}
