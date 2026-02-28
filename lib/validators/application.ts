import { z } from "zod";

export const applicationSchema = z.object({
  organizationId: z.string().min(1),
  propertyAddress: z.string().min(5),
  applicantEmail: z.string().email(),
  monthlyIncome: z.number().positive(),
  fcraConsent: z.literal(true)
});
