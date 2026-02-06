
import { DogBreed } from "@/interfaces/dogResponse";
import { DogCard } from "@/modules/dogs/ui/components/dogCard";
import { DogPageIndex } from "@/modules/dogs/ui/layout/doglayout";

type Props = {
  searchParams?: Promise<{ q?: string }>;
};

async function getDogs(q?: string): Promise<DogBreed[]> {
  const url = q?.trim()
    ? `https://api.thedogapi.com/v1/breeds/search?q=${encodeURIComponent(q)}`
    : "https://api.thedogapi.com/v1/breeds";

  const res = await fetch(url, {
    cache: "force-cache",
    headers: {
      "x-api-key": process.env.DOG_API_KEY!,
    },
  });

  return res.json();
}

export default async function DogsPage({ searchParams }: Props) {
  const sp = (await searchParams) ?? {};
  const q = sp.q ?? "";

  const dogs : DogBreed[] = await getDogs(q);

  return (
    <DogPageIndex dogs={dogs}/>
  );
}
