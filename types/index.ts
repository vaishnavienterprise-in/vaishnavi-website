import { z } from 'zod';

export const industries = [
  'FMCG',
  'Pharmaceutical',
  'Cosmetic',
  'Food & Beverage',
  'Chemical',
  'Healthcare',
  'Manufacturing',
  'Textile',
  'Electronics',
  'Packaging',
  'Printing',
  'Retail',
  'Industrial',
  'Logistics',
] as const;

export const assignedDays = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export const leadStatuses = [
  'New',
  'Follow Up',
  'Quotation Sent',
  'Closed',
] as const;

export const noteSchema = z.object({
  id: z.string().optional(),
  text: z.string(),
  createdAt: z.number().optional(),
  userId: z.string().optional(),
});

export const leadSchema = z.object({
  id: z.string().optional(),

  customerName: z
    .string()
    .min(1, 'Customer name is required'),

  companyName: z
    .string()
    .min(1, 'Company name is required'),

  phoneNumber: z
    .string()
    .min(10, 'Valid phone number is required'),

  email: z
    .string()
    .email()
    .optional()
    .or(z.literal('')),

  website: z
    .string()
    .url()
    .optional()
    .or(z.literal('')),

  address: z
    .string()
    .optional()
    .or(z.literal('')),

  industry: z.enum(industries),

  assignedDay: z.enum(assignedDays),

  status: z.enum(leadStatuses),

  followUpDate: z
    .number()
    .optional()
    .nullable(),

  notesHistory: z
    .array(noteSchema)
    .optional()
    .default([]),

  quotationAmount: z
    .number()
    .optional()
    .nullable(),

  paymentTerms: z
    .string()
    .optional()
    .nullable(),

  additionalItems: z
    .array(
      z.object({
        itemName: z.string(),
        itemRate: z.number(),
      })
    )
    .optional()
    .nullable(),

  companyProfileSentAt: z
    .number()
    .optional()
    .nullable(),

  companyProfileSentMethod: z
    .string()
    .optional()
    .nullable(),

  quotationSentDate: z
    .number()
    .optional()
    .nullable(),

  expectedClosingDate: z
    .number()
    .optional()
    .nullable(),

  createdAt: z.number().optional(),

  updatedAt: z.number().optional(),

  userId: z.string().optional(),
});

export type Note = z.infer<typeof noteSchema>;

export type Lead = z.infer<typeof leadSchema>;

export type LeadStatus =
  typeof leadStatuses[number];

export type Industry =
  typeof industries[number];

export type AssignedDay =
  typeof assignedDays[number];
