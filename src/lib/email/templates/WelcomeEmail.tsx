import { Button, Html, Text } from "@react-email/components";

export function WelcomeEmail({ name }: { name: string }) {
  return (
    <Html>
      <Text>Hello {name},</Text>
      <Text>Welcome to the Client Onboarding Platform!</Text>
      <Button
        href="http://localhost:3000"
        style={{
          background: "#000",
          color: "#fff",
          padding: "12px 20px",
          borderRadius: "6px",
        }}
      >
        Get Started
      </Button>
    </Html>
  );
}
