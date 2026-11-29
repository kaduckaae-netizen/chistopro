import { z } from "zod";
import { content } from "./content";
import { limits, services } from "./prices";

const { form } = content;
const quantity = z.number().int().min(limits.extras.min).max(limits.extras.max);
const service = z.enum(services, { error: form.serviceError });

function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length === 10 ? `+7${digits}` : `+7${digits.slice(1)}`;
}

const phone = z.string().trim().max(32, form.phoneError).refine((value) => {
  if (!/^(?:\+7|7|8)?[\d ()-]+$/.test(value)) return false;
  return /^(?:[3489]\d{9}|[78][3489]\d{9})$/.test(value.replace(/\D/g, ""));
}, form.phoneError).transform(normalizePhone);

const estimate = z.object({
  service,
  area: z.number().int().min(limits.area.min).max(limits.area.max),
  bathrooms: z.number().int().min(limits.bathrooms.min).max(limits.bathrooms.max),
  extras: z.object({ windows: quantity, fridge: quantity, oven: quantity, sofa: quantity }),
});

export const leadSchema = z.object({
  name: z.string().trim().min(2, form.nameError).max(80, form.nameError),
  phone,
  service,
  comment: z.string().trim().max(1000, form.commentError),
  consent: z.literal(true, { error: form.consentError }),
  website: z.string().max(200).optional(),
  estimate: estimate.optional(),
}).refine((lead) => !lead.estimate || lead.service === lead.estimate.service, {
  path: ["estimate"],
  message: form.estimateError,
});

export type LeadInput = z.input<typeof leadSchema>;
export type LeadField = "name" | "phone" | "service" | "comment" | "consent" | "estimate";
export type FieldErrors = Partial<Record<LeadField, string>>;

export function readErrors(error: z.ZodError<LeadInput>): FieldErrors {
  const fields = z.flattenError(error).fieldErrors;
  return {
    name: fields.name?.[0], phone: fields.phone?.[0], service: fields.service?.[0],
    comment: fields.comment?.[0], consent: fields.consent?.[0],
    estimate: fields.estimate?.length ? form.estimateError : undefined,
  };
}
