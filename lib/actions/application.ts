"use server";

import { prisma } from "@/lib/db/prisma";
import { applicationSchema } from "@/lib/validators/application";

export async function createApplication(input: unknown) {
  const parsed = applicationSchema.parse(input);
  return prisma.application.create({
    data: {
      organizationId: parsed.organizationId,
      propertyAddress: parsed.propertyAddress,
      applicantEmail: parsed.applicantEmail,
      monthlyIncome: parsed.monthlyIncome,
      fcraConsentAt: new Date()
    }
  });
}
