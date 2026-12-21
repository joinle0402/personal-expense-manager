import { isAxiosError } from 'axios';
import type { ValidationError } from '@/shared/types/api.ts';
import { notify } from '@/features/notification';
import type { FieldValues, UseFormSetError } from 'react-hook-form';

export function handleApiError<T extends FieldValues>(error: unknown, setError?: UseFormSetError<T> | null) {
    if (!isAxiosError<ValidationError>(error)) {
        notify.error('Đã xảy ra lỗi. Vui lòng thử lại.');
        return;
    }
    const { status, data } = error.response ?? {};

    if (status === 422 && data?.errors && setError) {
        Object.entries(data.errors).forEach(([field, messages]) => {
            setError(field as import('react-hook-form').Path<T>, {
                type: 'server',
                message: messages[0],
            });
        });
        return;
    }

    notify.error(data?.message || 'Đã xảy ra lỗi. Vui lòng thử lại.');
}
