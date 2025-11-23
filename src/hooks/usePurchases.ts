import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PurchaseForm } from "@/types";

export function useRegisterPurchase() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (newPurchase: PurchaseForm) => {
            const res = await fetch("/api/purchases", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newPurchase),
            });
            if (!res.ok) throw new Error("Failed to register purchase");
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["stock"] });
        },
    });
}
