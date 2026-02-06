import Link from "next/link";

export function Navigation() {
    return (
        <nav className="bg-neutral-950 w-[90px] md:w-[210px] pt-3  px-4 overflow-y-auto mt-2 rounded-t-2xl">
            
            <Link href={"/"} className="flex items-center gap-5 p-2 rounded hover:bg-neutral-800">
                <img src="/datadog.svg" className="w-12 h-12 min-w-12" />
                <span className="hidden md:block whitespace-nowrap text-white">
                    Dogs
                </span>
            </Link>

        </nav>
    );
}