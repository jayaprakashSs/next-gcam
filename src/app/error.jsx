'use client';

export default function Error({ error, reset }) {
    return (
        <div className="flex h-screen flex-col items-center justify-center gap-4">
            <h2 className="text-2xl font-bold text-red-600">Something went wrong!</h2>
            <button
                onClick={() => reset()}
                className="rounded-md bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700"
            >
                Try again
            </button>
        </div>
    );
}
