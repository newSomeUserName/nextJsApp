"use client";

import { useState } from "react";
import { DogBreed } from "@/interfaces/dogResponse";
import { DogCard } from "../../components/dogCard";

interface Dogs {
  dogs: DogBreed[];
}

export function DogPageIndex({ dogs }: Dogs) {

  const [count, setCount] = useState(12);

  const visibleDogs = dogs.slice(0, count);

  function loadMore() {
    setCount((prev) => prev + 12);
  }

  return (
    <div className="mt-3 px-6">

      {/* GRID */}
      <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(300px,1fr))] justify-items-center">
        {visibleDogs.map((dog) => (
          <DogCard key={dog.id} dog={dog} />
        ))}
      </div>

      {count < dogs.length && (
        <div className="flex justify-center mt-8">
          <button
            onClick={loadMore}
            className="px-6 py-3 bg-neutral-800 text-whiterounded-xl hover:bg-neutral-700 transition mb-5 rounded-2xl hover:text-white">
            Load more
          </button>
        </div>
      )}

    </div>
  );
}
