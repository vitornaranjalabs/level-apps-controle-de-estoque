"use client";

import { useState } from "react";
import { useProducts } from "@/hooks/useProducts";
import { useVendingMachines } from "@/hooks/useVendingMachines";
import { usePreviewWithdrawal, useConfirmWithdrawal } from "@/hooks/useWithdrawals";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function WithdrawalsPage() {
    const [form, setForm] = useState({ vending_machine_id: "", product_id: "", quantity: "", reason: "" });
    const [preview, setPreview] = useState<any>(null);
    const [message, setMessage] = useState("");

    const { data: products = [] } = useProducts();
    const { data: vms = [] } = useVendingMachines();
    const previewMutation = usePreviewWithdrawal();
    const confirmMutation = useConfirmWithdrawal();

    function handlePreview() {
        if (!form.product_id || !form.quantity) return;
        previewMutation.mutate(form, {
            onSuccess: (data) => {
                setPreview(data);
                setMessage("");
            },
            onError: (error: Error) => {
                setPreview(null);
                setMessage(error.message);
            },
        });
    }

    function handleConfirm() {
        confirmMutation.mutate(form, {
            onSuccess: () => {
                setMessage("Withdrawal confirmed successfully!");
                setForm({ vending_machine_id: "", product_id: "", quantity: "", reason: "" });
                setPreview(null);
                setTimeout(() => setMessage(""), 3000);
            },
            onError: (error: Error) => {
                setMessage(error.message);
            },
        });
    }

    return (
        <div className="space-y-8 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold tracking-tight">Withdrawal / Supply VM</h1>

            {message && (
                <Alert variant={message.includes("Error") || message.includes("Insufficient") ? "destructive" : "default"}>
                    <AlertDescription>{message}</AlertDescription>
                </Alert>
            )}

            <Card>
                <CardContent className="p-6 space-y-4">
                    <div className="space-y-2">
                        <Label>Vending Machine</Label>
                        <Select
                            value={form.vending_machine_id}
                            onValueChange={(value) => setForm({ ...form, vending_machine_id: value })}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select a VM..." />
                            </SelectTrigger>
                            <SelectContent>
                                {vms.map((vm: any) => (
                                    <SelectItem key={vm.id} value={vm.id.toString()}>{vm.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label>Product</Label>
                        <Select
                            value={form.product_id}
                            onValueChange={(value) => {
                                setForm({ ...form, product_id: value });
                                setPreview(null);
                            }}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select a product..." />
                            </SelectTrigger>
                            <SelectContent>
                                {products.map((p: any) => (
                                    <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label>Quantity</Label>
                        <Input
                            type="number"
                            value={form.quantity}
                            onChange={(e) => {
                                setForm({ ...form, quantity: e.target.value });
                                setPreview(null);
                            }}
                            min="1"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Reference / Reason</Label>
                        <Input
                            type="text"
                            value={form.reason}
                            onChange={(e) => setForm({ ...form, reason: e.target.value })}
                            placeholder="e.g., Weekly Restock"
                        />
                    </div>

                    <div className="pt-4">
                        {!preview ? (
                            <Button
                                onClick={handlePreview}
                                className="w-full"
                                disabled={previewMutation.isPending}
                            >
                                {previewMutation.isPending ? "Calculating..." : "Preview Cost"}
                            </Button>
                        ) : (
                            <div className="space-y-4">
                                <div className="bg-muted p-4 rounded border border-border">
                                    <h3 className="font-semibold mb-2">Preview</h3>
                                    <ul className="text-sm space-y-1 text-muted-foreground">
                                        {preview.lines.map((line: any, idx: number) => (
                                            <li key={idx}>
                                                Batch #{line.lote_id}: {line.quantity} units @ ${line.unit_cost.toFixed(2)} = <strong>${line.total_cost.toFixed(2)}</strong>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-3 pt-3 border-t border-border font-bold text-lg">
                                        Total Cost: ${preview.totalCost.toFixed(2)}
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <Button
                                        variant="outline"
                                        onClick={() => setPreview(null)}
                                        className="flex-1"
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        onClick={handleConfirm}
                                        className="flex-1"
                                        disabled={confirmMutation.isPending}
                                    >
                                        {confirmMutation.isPending ? "Confirming..." : "Confirm Withdrawal"}
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
