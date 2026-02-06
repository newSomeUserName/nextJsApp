

export function LoadingDog() {
    return <div className="p-6">
        <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(300px,1fr))]">
            {Array.from({ length: 8 }).map((_, i) => (
                <div
                    key={i}
                    className="p-4 border rounded-xl shadow animate-pulse w-full min-w-[300px] max-w-[450px]"
                >
                    <div className="w-full h-48 bg-gray-200 rounded-lg" />

                    <div className="h-6 bg-gray-200 rounded w-3/4 mt-3" />

                    <div className="h-4 bg-gray-200 rounded w-full mt-3" />
                    <div className="h-4 bg-gray-200 rounded w-5/6 mt-2" />
                    <div className="h-4 bg-gray-200 rounded w-2/3 mt-2" />
                    <div className="h-4 bg-gray-200 rounded w-3/4 mt-2" />

                    <div className="h-4 bg-gray-200 rounded w-full mt-4" />
                    <div className="h-4 bg-gray-200 rounded w-11/12 mt-2" />
                </div>
            ))}
        </div>
    </div>
}