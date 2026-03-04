export default function Input({ className = "", ...props }) {
    return (
        <input
            className={`block w-full rounded-md border border-zinc-300 p-2 focus:border-blue-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 ${className}`}
            {...props}
        />
    );
}
