import { IntakeForm } from "@/components/admin/IntakeForm";

export default function FormsPage() {
  return (
    <div className="flex flex-col flex-1">
      <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black mb-8">
        Forms
      </h1>
      <IntakeForm />
    </div>
  );
}
