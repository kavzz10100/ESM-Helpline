import { z } from "zod";
import { services } from "./services";

export const CONSENT_VERSION = "2026-10-v1";
const slugs = services.map((s) => s.slug) as [string, ...string[]];

export const requestBaseSchema = z.object({
  serviceSlug: z.enum(slugs),
  fullName: z.string().trim().min(2, "Please enter your full name").max(100),
  relationship: z.enum(["self", "spouse", "son-daughter", "other"], { message: "Please choose who needs help" }),
  mobile: z.string().trim().regex(/^(?:\+?91[- ]?)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z.string().trim().email("Enter a valid email").max(120).optional().or(z.literal("")),
  location: z.string().trim().max(120).optional().or(z.literal("")),
  preferredContact: z.enum(["call", "whatsapp", "sms", "email"]),
  preferredLanguage: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please tell us briefly what help you need (at least 10 characters)").max(1000),
  consent: z.boolean().refine((v) => v === true, { message: "Consent is needed so we can contact you" }),
  website: z.string().max(0).optional(), // honeypot: must stay empty
  turnstileToken: z.string().optional(),
});

export const requestSchema = requestBaseSchema.superRefine((data, ctx) => {
  if (data.preferredContact === "email" && !data.email) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["email"],
      message: "Enter an email address to use email as your preferred contact method.",
    });
  }
});
export type RequestInput = z.infer<typeof requestSchema>;

export const trackSchema = z.object({
  requestId: z.string().trim().toUpperCase().regex(/^HLP-[A-Z0-9]{8}$/),
  mobile: z.string().trim().regex(/^(?:\+?91[- ]?)?[6-9]\d{9}$/),
});

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100),
  mobile: z.string().trim().regex(/^(?:\+?91[- ]?)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z.string().trim().email("Enter a valid email").max(120).optional().or(z.literal("")),
  subject: z.string().trim().min(3, "Please enter a subject").max(150),
  message: z.string().trim().min(10, "Please provide your query details (at least 10 characters)").max(1000),
  website: z.string().max(0).optional(), // honeypot
});
export type ContactInput = z.infer<typeof contactSchema>;

export const normaliseMobile = (m: string) => m.replace(/\D/g, "").slice(-10);
