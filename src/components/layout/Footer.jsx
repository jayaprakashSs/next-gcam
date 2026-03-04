export default function Footer() {
    return (
        <footer className="border-t p-6 text-center text-zinc-500 bg-white dark:bg-black">
            &copy; {new Date().getFullYear()} G-CAM. All rights reserved.
        </footer>
    );
}
