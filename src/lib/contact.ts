import type { ServiceId } from "./services";

export type InquiryValues = {
  name: string;
  email: string;
  company: string;
  services: ServiceId[];
  budget: string;
  message: string;
};

export type InquiryErrors = Partial<Record<keyof InquiryValues, string>>;

export const budgets = ["Under €15k", "€15k–40k", "€40k–80k", "€80k+"] as const;

export const MESSAGE_MIN = 30;
export const MESSAGE_MAX = 2000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiry(v: InquiryValues): InquiryErrors {
  const errors: InquiryErrors = {};
  const name = v.name.trim();
  const message = v.message.trim();

  if (!name) errors.name = "Enter your name.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";

  if (!v.email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL_RE.test(v.email.trim()))
    errors.email = "Enter an email address like name@company.com.";

  if (v.services.length === 0)
    errors.services = "Choose at least one service.";

  if (!v.budget) errors.budget = "Choose a budget range.";

  if (!message) errors.message = "Tell us a little about your project.";
  else if (message.length < MESSAGE_MIN)
    errors.message = `Add a bit more detail (at least ${MESSAGE_MIN} characters).`;
  else if (message.length > MESSAGE_MAX)
    errors.message = `Keep it under ${MESSAGE_MAX} characters.`;

  return errors;
}

/**
 * Delivers an inquiry. This demo resolves on the client after a short delay;
 * swap the body for a fetch to your form endpoint or a Server Action.
 */
export async function submitInquiry(values: InquiryValues): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 1100));
  if (process.env.NODE_ENV === "development") {
    console.info("Inquiry received", values);
  }
}
