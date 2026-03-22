import { getProjectsByClientId } from "@/lib/projects/actions";
import Link from "next/link";

export default async function PortalPage() {
  const projects = await getProjectsByClientId(1); // Hardcoded client ID for now

  return (
    <div className="flex flex-col flex-1">
      <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black mb-8">
        Your Projects
      </h1>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <ul>
          {projects.map((project) => (
            <li key={project.id}>
              <Link href={`/portal/${project.id}`}>{project.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
