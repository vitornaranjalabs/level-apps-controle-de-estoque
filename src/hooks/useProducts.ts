import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Product, ProductForm } from "@/types";

export function useProducts() {
    return useQuery<Product[]>({
        queryKey: ["products"],
        queryFn: () => fetch("/api/products").then((res) => res.json()),
    });
}

export function useCreateProduct() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (newProduct: ProductForm) => {
            const res = await fetch("/api/products", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newProduct),
            });
            if (!res.ok) throw new Error("Failed to create product");
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["products"] });
        },
    });
}
