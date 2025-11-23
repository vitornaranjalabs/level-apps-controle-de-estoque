"use client";

import { useState } from "react";
import { useProducts, useCreateProduct } from "@/hooks/useProducts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Label } from "@/components/ui/label";

export default function ProductsPage() {
    const [form, setForm] = useState({ name: "", sku: "", unit: "un", correlacao_vm_pay: "", category: "" });

    const { data: products = [] } = useProducts();
    const mutation = useCreateProduct();

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        mutation.mutate(form, {
            onSuccess: () => {
                setForm({ name: "", sku: "", unit: "un", correlacao_vm_pay: "", category: "" });
            },
        });
    }

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold tracking-tight">Products</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Add New Product</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                placeholder="Product Name"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="sku">SKU</Label>
                            <Input
                                id="sku"
                                placeholder="SKU"
                                value={form.sku}
                                onChange={(e) => setForm({ ...form, sku: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="unit">Unit</Label>
                            <Input
                                id="unit"
                                placeholder="e.g., un, kg"
                                value={form.unit}
                                onChange={(e) => setForm({ ...form, unit: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="vm_pay">VMPay Correlation</Label>
                            <Input
                                id="vm_pay"
                                placeholder="VMPay Name"
                                value={form.correlacao_vm_pay}
                                onChange={(e) => setForm({ ...form, correlacao_vm_pay: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="category">Category</Label>
                            <Input
                                id="category"
                                placeholder="Category"
                                value={form.category}
                                onChange={(e) => setForm({ ...form, category: e.target.value })}
                            />
                        </div>
                        <div className="flex items-end">
                            <Button type="submit" className="w-full" disabled={mutation.isPending}>
                                {mutation.isPending ? "Saving..." : "Save Product"}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>

            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>SKU</TableHead>
                                <TableHead>Unit</TableHead>
                                <TableHead>VMPay Name</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.map((p: any) => (
                                <TableRow key={p.id}>
                                    <TableCell>{p.id}</TableCell>
                                    <TableCell className="font-medium">{p.name}</TableCell>
                                    <TableCell className="text-muted-foreground">{p.sku}</TableCell>
                                    <TableCell className="text-muted-foreground">{p.unit}</TableCell>
                                    <TableCell className="text-muted-foreground">{p.correlacao_vm_pay}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
