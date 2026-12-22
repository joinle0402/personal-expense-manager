import { z } from 'zod';
import { CATEGORY_COLOR_VALUES } from '@/features/categories/constants/category-colors.ts';

export const categorySchema = z.object({
    name: z.string().trim().min(1, 'Vui lòng nhập tên danh mục').max(255, 'Tên danh mục tối đa 255 ký tự'),
    type: z.enum(['expense', 'income'], { message: 'Vui lòng chọn loại thu chi' }),
    color: z.enum(CATEGORY_COLOR_VALUES, { message: 'Vui lòng chọn màu cho danh mục' }),
    active: z.boolean(),
});

export type CategoryFormValues = z.infer<typeof categorySchema>;
