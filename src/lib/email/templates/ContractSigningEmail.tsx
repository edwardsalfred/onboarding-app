import { Button, Html, Text } from "@react-email/components";

export function ContractSigningEmail({ signingLink }: { signingLink: string }) {
  return (
    <Html>
      <Text>Hello,</Text>
      <Text>You have a new contract to sign. Please click the button below to review and sign the contract.</Text>
      <Button
        href={signingLink}
        style={{
          background: "#000",
          color: "#fff",
          padding: "12px 20px",
          borderRadius: "6px",
        }}
      >
        Review and Sign Contract
      </Button>
    </Html>
  );
}
