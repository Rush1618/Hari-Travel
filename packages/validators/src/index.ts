import { z } from 'zod';
import { AccommodationType } from '@hhh/shared';

export const createEnquirySchema = z.object({
  name: z.string().trim().min(2, 'Name is required').max(120),
  email: z.string().trim().email('Valid email is required'),
  whatsappNumber: z.string().trim().min(8, 'Valid WhatsApp/phone number is required').max(20),
  destination: z.string().trim().min(2, 'Destination is required').max(120),
  departureCity: z.string().trim().min(2).max(100).optional(),
  checkInDate: z.string().optional(),
  checkOutDate: z.string().optional(),
  adults: z.coerce.number().int().min(1).max(100).default(2),
  children: z.coerce.number().int().min(0).max(50).default(0),
  accommodationType: z.nativeEnum(AccommodationType).default(AccommodationType.HOTEL),
  budgetRange: z.string().trim().max(80).optional(),
  travelCategory: z.string().trim().max(80).optional(),
  specialRequirements: z.string().trim().max(1000).optional(),
  message: z.string().trim().max(2000).optional(),
});

export type CreateEnquiryInput = z.infer<typeof createEnquirySchema>;

export const registerCustomerSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  phone: z.string().trim().min(8).max(20),
  password: z.string().min(8, 'Password must be at least 8 characters').max(128),
  dpdpConsent: z.literal(true, {
    errorMap: () => ({ message: 'Privacy policy consent is required.' }),
  }),
});

export type RegisterCustomerInput = z.infer<typeof registerCustomerSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export type LoginInput = z.infer<typeof loginSchema>;
