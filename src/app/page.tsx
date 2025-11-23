import Link from "next/link";

export default function Home() {
	return (
		<div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
			<h1 className="text-5xl font-bold tracking-tight text-gray-900">
				Stock Manager
			</h1>
			<p className="text-xl text-gray-600 max-w-lg">
				FIFO inventory management system for vending machines.
				Track costs, margins, and stock levels with precision.
			</p>
			<div className="flex gap-4">
				<Link
					href="/dashboard"
					className="px-6 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition shadow-lg hover:shadow-xl"
				>
					Go to Dashboard
				</Link>
			</div>
		</div>
	);
}
