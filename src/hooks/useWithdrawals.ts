import { useMutation, useQueryClient } from "@tanstack/react-query";
import { WithdrawalForm, WithdrawalPreview } from "@/types";

export function usePreviewWithdrawal() {
    return useMutation<WithdrawalPreview, Error, WithdrawalForm>({
        mutationFn: async (formData: WithdrawalForm) => {
            const res = await fetch("/api/withdrawals", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...formData, preview: true }),
            });
            const data = await res.json() as WithdrawalPreview;
            if (!res.ok) throw new Error((data as any).error || "Error calculating preview");
            return data;
        },
    });
}

export function useConfirmWithdrawal() {
    const queryClient = useQueryClient();

    return useMutation<any, Error, WithdrawalForm>({
        mutationFn: async (formData: WithdrawalForm) => {
            const res = await fetch("/api/withdrawals", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            const data = await res.json();
            if (!res.ok) throw new Error((data as any).error || "Error processing withdrawal");
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["stock"] });
        },
    });
}
