export default function Sidebar() {
    return (
        <div className="h-full w-full bg-zinc-50 dark:bg-zinc-900 p-4">
            <ul className="space-y-2">
                <li><a href="/dashboard" className="block p-2 rounded hover:bg-zinc-200">Main</a></li>
                <li><a href="/users" className="block p-2 rounded hover:bg-zinc-200">Users</a></li>
                <li><a href="/devices" className="block p-2 rounded hover:bg-zinc-200">Devices</a></li>
            </ul>
        </div>
    );
}
