import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="bg-card border-b border-border p-4">
            <div className="container mx-auto flex justify-between items-center">
                <Link href="/" className="text-xl font-bold text-primary">
                    Stock Manager
                </Link>
                <div className="flex gap-6">
                    <Link href="/dashboard" className="text-muted-foreground hover:text-primary transition-colors">Dashboard</Link>
                    <Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">Products</Link>
                    <Link href="/purchases" className="text-muted-foreground hover:text-primary transition-colors">Purchases</Link>
                    <Link href="/withdrawals" className="text-muted-foreground hover:text-primary transition-colors">Withdrawals</Link>
                </div>
            </div>
        </nav>
    );
}
