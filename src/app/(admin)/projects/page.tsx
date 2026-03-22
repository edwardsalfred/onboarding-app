import { Button } from "@/components/ui/button";
import { createProject } from "@/lib/projects/actions";
import { Input } from "@/components/ui/input";

export default function ProjectsPage() {
  return (
    <div className="flex flex-col flex-1">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black">
          Projects
        </h1>
        <form
          action={async (formData: FormData) => {
            "use server";
            const name = formData.get("name") as string;
            await createProject(name, 1); // Hardcoded client ID for now
          }}
          className="flex items-center space-x-2"
        >
          <Input name="name" placeholder="Project Name" />
          <Button type="submit">Create Project</Button>
        </form>
      </div>
    </div>
  );
}
