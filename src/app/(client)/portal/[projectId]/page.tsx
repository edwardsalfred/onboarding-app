import { ProjectProgress } from "@/components/client/ProjectProgress";
import { DeliverablesStatus } from "@/components/client/DeliverablesStatus";
import { OnboardingChecklist } from "@/components/client/OnboardingChecklist";

export default function ProjectPortalPage({ params }: { params: { projectId: string } }) {
  return (
    <div className="flex flex-col flex-1">
      <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black mb-8">
        Client Portal for Project {params.projectId}
      </h1>
      <ProjectProgress />
      <DeliverablesStatus />
      <OnboardingChecklist />
    </div>
  );
}
