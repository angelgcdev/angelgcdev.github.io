import { z } from "zod";

const requiredText = z.string().trim().min(1);

export const cvSchema = z.object({
  name: requiredText,
  title: requiredText,
  location: requiredText,
  profile: requiredText,
  contact: z.array(z.object({
    service: z.enum(["gmail", "whatsapp", "linkedin", "github"]).optional(),
    label: requiredText,
    href: z.string().url().refine((href) => /^(https:\/\/|mailto:|tel:)/.test(href)),
  })).min(1),
  experience: z.array(z.object({
    role: requiredText,
    organization: requiredText,
    period: requiredText,
    details: z.array(requiredText).min(1),
  })).min(1),
  education: z.object({
    program: requiredText,
    institution: requiredText,
    status: requiredText,
  }),
  skills: z.array(z.object({ label: requiredText, value: requiredText })).min(1),
  languages: requiredText,
});

export type Cv = z.infer<typeof cvSchema>;
