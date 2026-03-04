export default function Navbar() {
    return (
        <nav className="flex items-center justify-between border-b p-4 bg-white dark:bg-black">
            <div className="text-xl font-bold">G-CAM</div>
            <div className="flex gap-4">
                <a href="/" className="hover:text-blue-600">Home</a>
                <a href="/login" className="hover:text-blue-600">Login</a>
            </div>
        </nav>
    );
}
