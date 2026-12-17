import { z } from 'zod';

export const loginSchema = z.object({
    email: z.string().trim().min(1, 'Vui lòng nhập email').pipe(z.email('Email không hợp lệ')),
    password: z.string().trim().min(1, 'Vui lòng nhập mật khẩu').min(4, 'Mật khẩu tối thiểu 4 ký tự'),
});

export const registerSchema = z
    .object({
        name: z.string().trim().min(1, 'Vui lòng nhập họ tên').max(255, 'Tối đa 255 ký tự'),
        email: z.string().min(1, 'Vui lòng nhập email').email('Email không hợp lệ'),
        password: z.string().min(1, 'Mật khẩu tối thiểu 8 ký tự'),
        password_confirmation: z.string().min(1, 'Vui lòng nhập lại mật khẩu'),
    })
    .refine((data) => data.password === data.password_confirmation, {
        message: 'Mật khẩu xác nhận không khớp',
        path: ['password_confirmation'],
    });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
