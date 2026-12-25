import { z } from 'zod';
import { isLucideIconName } from '@/shared/icons/lucide-icons.ts';

export const accountTypeSchema = z.object({
    code: z
        .string()
        .trim()
        .min(1, 'Vui lòng nhập mã loại tài khoản')
        .max(50, 'Mã loại tài khoản tối đa 50 ký tự')
        .regex(/^[A-Z][A-Z0-9_]*$/, 'Chỉ dùng chữ in hoa, số và dấu gạch dưới, bắt đầu bằng chữ'),
    name: z.string().trim().min(1, 'Vui lòng nhập tên loại tài khoản').max(255, 'Tên loại tài khoản tối đa 50 ký tự'),
    icon: z.string().refine(isLucideIconName, 'Biểu tượng không hợp lệ').nullable(),
    active: z.boolean(),
});

export type AccountTypeFormValues = z.infer<typeof accountTypeSchema>;
