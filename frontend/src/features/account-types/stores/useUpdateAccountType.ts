import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { AccountTypeUpdatePayload } from '@/features/account-types/types/account-type.type.ts';
import { accountTypeApi } from '@/features/account-types/api/account-type.api.ts';
import { accountTypeKeys } from '@/features/account-types/hooks/account-type.keys.ts';

export function useUpdateAccountType() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, payload }: { id: string; payload: AccountTypeUpdatePayload }) => accountTypeApi.update(id, payload),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: accountTypeKeys.all });
        },
    });
}
