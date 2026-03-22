import { signIn } from "@/lib/auth";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center py-32 px-16 bg-white">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black mb-8">
          Client Onboarding Platform
        </h1>
        <form
          action={async () => {
            "use server";
            await signIn("google");
          }}
        >
          <Button type="submit">Sign In with Google</Button>
        </form>
      </main>
    </div>
  );
}
