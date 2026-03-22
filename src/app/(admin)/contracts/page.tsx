import ContractEditor from "@/components/admin/ContractEditor";
import { Button } from "@/components/ui/button";
import { generateSigningToken } from "@/lib/projects/actions";
import { sendContractSigningEmail } from "@/lib/email/actions";

export default function ContractsPage() {
  return (
    <div className="flex flex-col flex-1">
      <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black mb-8">
        Contract Builder
      </h1>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <ContractEditor />
        <div className="flex justify-end mt-4 space-x-2">
          <Button>Save Contract</Button>
          <form
            action={async () => {
              "use server";
              const token = await generateSigningToken(1); // Hardcoded contract ID
              const url = new URL(process.env.NEXTAUTH_URL!)
              const signingLink = `${url.origin}/sign/${token}`;
              await sendContractSigningEmail("test@example.com", signingLink);
            }}
          >
            <Button type="submit">Send for Signature</Button>
          </form>
        </div>
      </div>
    </div>
  );
}