"use client";

import { useStock } from "@/hooks/useStock";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Plus, ArrowRight, Package, AlertTriangle } from "lucide-react";

export default function DashboardPage() {
    const { data: stock = [], isLoading: loading } = useStock();

    const totalValue = stock.reduce((acc, item) => acc + item.total_value, 0);
    const lowStockItems = stock.filter((item) => item.total_stock < 10);

    if (loading) return <div className="p-8 text-center text-muted-foreground">Loading dashboard...</div>;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <div className="text-right">
                    <p className="text-sm text-muted-foreground">Total Stock Value</p>
                    <p className="text-3xl font-bold text-primary">${totalValue.toFixed(2)}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 gap-4">
                        <Button asChild variant="outline" className="h-auto flex-col p-4 hover:bg-accent hover:text-accent-foreground">
                            <Link href="/purchases">
                                <Plus className="h-6 w-6 mb-2" />
                                <span>Register Purchase</span>
                            </Link>
                        </Button>
                        <Button asChild variant="outline" className="h-auto flex-col p-4 hover:bg-accent hover:text-accent-foreground">
                            <Link href="/withdrawals">
                                <ArrowRight className="h-6 w-6 mb-2" />
                                <span>Withdraw / Supply</span>
                            </Link>
                        </Button>
                        <Button asChild variant="outline" className="h-auto flex-col p-4 hover:bg-accent hover:text-accent-foreground">
                            <Link href="/products">
                                <Package className="h-6 w-6 mb-2" />
                                <span>Manage Products</span>
                            </Link>
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Low Stock Alerts</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {lowStockItems.length === 0 ? (
                            <p className="text-muted-foreground">No items running low.</p>
                        ) : (
                            <ul className="space-y-2">
                                {lowStockItems.map((item) => (
                                    <li key={item.id} className="flex justify-between items-center p-2 bg-destructive/10 rounded text-destructive">
                                        <span className="flex items-center gap-2">
                                            <AlertTriangle className="h-4 w-4" />
                                            {item.name}
                                        </span>
                                        <span className="font-bold">{item.total_stock} {item.unit}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Current Stock Levels</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Product</TableHead>
                                <TableHead className="text-right">Quantity</TableHead>
                                <TableHead className="text-right">Value</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {stock.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.name}</TableCell>
                                    <TableCell className="text-right">{item.total_stock} {item.unit}</TableCell>
                                    <TableCell className="text-right font-mono">${item.total_value.toFixed(2)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
