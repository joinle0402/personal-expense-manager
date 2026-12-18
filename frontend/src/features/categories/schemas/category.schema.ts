import { z } from 'zod';

export const categorySchema = z.object({
    name: z.string(),
    type: z.string(),
    active: z.boolean(),
});

export type CategoryFormValues = z.infer<typeof categorySchema>;
