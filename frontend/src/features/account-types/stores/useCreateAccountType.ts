import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { AccountType, AccountTypeCreatePayload } from '@/features/account-types/types/account-type.type.ts';
import { accountTypeApi } from '@/features/account-types/api/account-type.api.ts';
import { accountTypeKeys } from '@/features/account-types/hooks/account-type.keys.ts';

export function useCreateAccountType() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: AccountTypeCreatePayload): Promise<AccountType> => accountTypeApi.create(payload),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: accountTypeKeys.all });
        },
    });
}
