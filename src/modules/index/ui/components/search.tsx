"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";


export function Search() {

    const router = useRouter();
    const params = useSearchParams();

    const [query, setQuery] = useState(params.get("q") ?? "");


    useEffect(() => {
        setQuery(params.get("q") ?? "");
    }, [params]);

    function handleChange(value: string) {
        setQuery(value);

        const newParams = new URLSearchParams(params.toString());

        if (value.trim()) newParams.set("q", value);
        else newParams.delete("q");

        router.push(`/?${newParams.toString()}`);
    }

    return <div className="flex  w-full">
        <form className="flex items-center gap-2 bg-neutral-800 rounded-full px-4 py-2 w-full max-w-[500px]" onSubmit={e=> e.preventDefault()}>

            <input
                className="flex-1 bg-transparent outline-none w-full max-w-[500px] text-white placeholder-blue-50"
                placeholder="What do you want to play?"
                onChange={e=>handleChange(e.target.value)}
            />

            <div className="border-l-1 pl-3">
                <button className="text-white">Search</button>
            </div>
        </form>
    </div>



}