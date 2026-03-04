export default function DashboardLayout({ children }) {
    return (
        <div className="flex min-h-screen">
            <aside className="w-64 bg-zinc-100 dark:bg-zinc-900 border-r p-4">
                <h2 className="text-xl font-bold mb-4">Dashboard</h2>
                <nav className="space-y-2">
                    <a href="/users" className="block p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded">Users</a>
                    <a href="/devices" className="block p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded">Devices</a>
                </nav>
            </aside>
            <main className="flex-1 p-8">
                {children}
            </main>
        </div>
    );
}
