export default function EmptyState({ message = "No data available." }) {
    return (
        <div className="flex flex-col items-center justify-center p-12 text-center text-zinc-500">
            <div className="text-4xl">📭</div>
            <p className="mt-2">{message}</p>
        </div>
    );
}
