import { z } from 'zod';

export const categorySchema = z.object({
    name: z.string().trim().min(1, 'Vui lòng nhập tên danh mục').max(255, 'Tên danh mục tối đa 255 ký tự'),
    type: z.enum(['expense', 'income'], { message: 'Vui lòng chọn loại thu chi' }),
    active: z.boolean(),
});

export type CategoryFormValues = z.infer<typeof categorySchema>;
