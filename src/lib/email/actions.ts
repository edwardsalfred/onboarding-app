'use server'

import { resend } from ".";
import { WelcomeEmail } from "./templates/WelcomeEmail";
import { ContractSigningEmail } from "./templates/ContractSigningEmail";

export async function sendWelcomeEmail(to: string, name: string) {
  await resend.emails.send({
    from: 'onboarding@resend.dev', // This will be your verified domain
    to,
    subject: 'Welcome to the Client Onboarding Platform!',
    react: <WelcomeEmail name={name} />,
  });
}

export async function sendContractSigningEmail(to: string, signingLink: string) {
  await resend.emails.send({
    from: 'onboarding@resend.dev', // This will be your verified domain
    to,
    subject: 'You have a new contract to sign',
    react: <ContractSigningEmail signingLink={signingLink} />,
  });
}
