import { z } from 'zod';

// Enums
export const GenderEnum = z.enum(['MALE', 'FEMALE']);
export const ReligionEnum = z.enum([
  'HINDU',
  'MUSLIM',
  'CHRISTIAN',
  'SIKH',
  'JAIN',
  'BUDDHIST',
  'OTHER',
]);
export const RequestStatusEnum = z.enum(['PENDING', 'ACCEPTED', 'REJECTED']);

// Form validation schemas
export const basicInfoSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters'),
  gender: GenderEnum,
  dateOfBirth: z
    .date()
    .max(new Date(), 'Date of birth cannot be in the future'),
  religion: ReligionEnum,
  caste: z.string().optional(),
});

export const additionalDetailsSchema = z.object({
  height: z
    .number()
    .min(120, 'Height must be at least 120cm')
    .max(250, 'Height must be less than 250cm'),
  salary: z.number().min(0, 'Salary cannot be negative').optional(),
  bio: z.string().max(500, 'Bio must be less than 500 characters').optional(),
});

export const preferencesSchema = z
  .object({
    minAge: z
      .number()
      .min(18, 'Minimum age must be at least 18')
      .max(100, 'Minimum age must be less than 100')
      .optional(),
    maxAge: z
      .number()
      .min(18, 'Maximum age must be at least 18')
      .max(100, 'Maximum age must be less than 100')
      .optional(),
    minHeight: z
      .number()
      .min(120, 'Minimum height must be at least 120cm')
      .max(250, 'Minimum height must be less than 250cm')
      .optional(),
    maxHeight: z
      .number()
      .min(120, 'Maximum height must be at least 120cm')
      .max(250, 'Maximum height must be less than 250cm')
      .optional(),
    preferredReligions: z.array(ReligionEnum),
  })
  .refine(
    (data) => {
      if (data.minAge && data.maxAge) {
        return data.minAge <= data.maxAge;
      }
      return true;
    },
    {
      message: 'Minimum age must be less than or equal to maximum age',
      path: ['maxAge'],
    }
  )
  .refine(
    (data) => {
      if (data.minHeight && data.maxHeight) {
        return data.minHeight <= data.maxHeight;
      }
      return true;
    },
    {
      message: 'Minimum height must be less than or equal to maximum height',
      path: ['maxHeight'],
    }
  );

export const authSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const connectionRequestSchema = z.object({
  receiverId: z.string().uuid('Invalid receiver ID'),
  message: z
    .string()
    .max(500, 'Message must be less than 500 characters')
    .optional(),
});

// Type exports
export type BasicInfoInput = z.infer<typeof basicInfoSchema>;
export type AdditionalDetailsInput = z.infer<typeof additionalDetailsSchema>;
export type PreferencesInput = z.infer<typeof preferencesSchema>;
export type AuthInput = z.infer<typeof authSchema>;
export type ConnectionRequestInput = z.infer<typeof connectionRequestSchema>;
