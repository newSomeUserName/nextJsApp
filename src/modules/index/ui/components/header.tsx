import Image from "next/image";
import { Search } from "./search";
import Link from "next/link";


export function Header() {
    return <div className="w-full py-2 bg-neutral-950 flex">
        <div className="flex gap-3 min-w-[400px] mx-auto">
            <Link href={"/index"}> <Image src={"/home.svg"} alt="home" width={50} height={50} className="p-1 bg-neutral-800 rounded-full hover:bg-neutral-600" /></Link>
            <Search />
        </div>

    </div>
}