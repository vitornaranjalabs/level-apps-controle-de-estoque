import { useQuery } from "@tanstack/react-query";
import { VendingMachine } from "@/types";

export function useVendingMachines() {
    return useQuery<VendingMachine[]>({
        queryKey: ["vending-machines"],
        queryFn: () => fetch("/api/vending-machines").then((res) => res.json()),
    });
}
