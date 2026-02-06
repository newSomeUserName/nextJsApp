"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function MainVisuall() {
    const panelRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.set(panelRef.current, { x: "-130%" });

        gsap.to(panelRef.current, {
            x: "0%",
            duration: 0.7,
            ease: "power3.out",
            delay: 0.3,
        });
    }, []);

    return (
        <div
            ref={panelRef}
            className="bg-white shadow-2xl p-6 mt-3 ml-5 rounded-2xl w-full max-w-[70%] px-10 py-20"
        >
            <div className="flex flex-col">
                <h1 className="text-3xl">Hello</h1>
                <p>My name is German</p>
                <p>I am a full-stack developer based in Japan.</p>
                <p>I enjoy creating scalable web systems, APIs, and modern UI interfaces.</p>
            </div>
        </div>
   
    );
}
