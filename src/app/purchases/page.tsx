"use client";

import { useState } from "react";
import { useProducts } from "@/hooks/useProducts";
import { useRegisterPurchase } from "@/hooks/usePurchases";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function PurchasesPage() {
    const [form, setForm] = useState({ product_id: "", quantity: "", unit_cost: "", supplier: "", expiry_date: "" });
    const [message, setMessage] = useState("");

    const { data: products = [] } = useProducts();
    const mutation = useRegisterPurchase();

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        mutation.mutate(form, {
            onSuccess: () => {
                setMessage("Purchase registered successfully!");
                setForm({ product_id: "", quantity: "", unit_cost: "", supplier: "", expiry_date: "" });
                setTimeout(() => setMessage(""), 3000);
            },
            onError: () => {
                setMessage("Error registering purchase.");
            },
        });
    }

    return (
        <div className="space-y-8 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold tracking-tight">Register Purchase (Stock Entry)</h1>

            {message && (
                <Alert variant={message.includes("Error") ? "destructive" : "default"}>
                    <AlertDescription>{message}</AlertDescription>
                </Alert>
            )}

            <Card>
                <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label>Product</Label>
                            <Select
                                value={form.product_id}
                                onValueChange={(value) => setForm({ ...form, product_id: value })}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a product..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {products.map((p: any) => (
                                        <SelectItem key={p.id} value={p.id.toString()}>{p.name} ({p.unit})</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Quantity</Label>
                                <Input
                                    type="number"
                                    value={form.quantity}
                                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                                    required
                                    min="1"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Unit Cost</Label>
                                <Input
                                    type="number"
                                    step="0.01"
                                    value={form.unit_cost}
                                    onChange={(e) => setForm({ ...form, unit_cost: e.target.value })}
                                    required
                                    min="0"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>Supplier (Optional)</Label>
                            <Input
                                type="text"
                                value={form.supplier}
                                onChange={(e) => setForm({ ...form, supplier: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Expiry Date (Optional)</Label>
                            <Input
                                type="date"
                                value={form.expiry_date}
                                onChange={(e) => setForm({ ...form, expiry_date: e.target.value })}
                            />
                        </div>

                        <Button type="submit" className="w-full" disabled={mutation.isPending}>
                            {mutation.isPending ? "Registering..." : "Register Entry"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
