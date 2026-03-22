import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";

export async function createProject(name: string, clientId: number) {
  await db.insert(projects).values({
    name,
    clientId,
    organizationId: 1, // This will be dynamic in a real app
    status: "Onboarding",
  });

  revalidatePath("/projects");
}

export async function getProjectsByClientId(clientId: number) {
  const userProjects = await db.query.projects.findMany({
    where: eq(projects.clientId, clientId),
  });
  return userProjects;
}

export async function generateSigningToken(contractId: number) {
  // In a real app, you would use a library like jsonwebtoken to create a JWT
  return `dummy-token-for-contract-${contractId}`;
}
