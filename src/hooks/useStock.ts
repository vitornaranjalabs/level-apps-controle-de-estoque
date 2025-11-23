import { useQuery } from "@tanstack/react-query";
import { StockItem } from "@/types";

export function useStock() {
    return useQuery<StockItem[]>({
        queryKey: ["stock"],
        queryFn: () => fetch("/api/stock").then((res) => res.json()),
    });
}
