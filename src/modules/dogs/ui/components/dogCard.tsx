import { DogBreed } from "@/interfaces/dogResponse";

interface Dog{
    dog : DogBreed
}

export function DogCard({ dog }: Dog) {
  return (
    <div className="p-4 border rounded-xl shadow w-full min-w-[300px] max-w-[450px] bg-white">
      <img
        src={dog.image?.url}
        alt={dog.name}
        className="w-full h-48 object-cover rounded-lg"
      />

      <h2 className="text-xl font-bold mt-2">{dog.name}</h2>

      <p><b>Group:</b> {dog.breed_group}</p>
      <p><b>Bred for:</b> {dog.bred_for}</p>
      <p><b>Life span:</b> {dog.life_span}</p>
      <p><b>Origin:</b> {dog.origin}</p>

      <p><b>Weight:</b> {dog.weight.metric} kg</p>
      <p><b>Height:</b> {dog.height.metric} cm</p>

      <p className="text-sm mt-2">
        <b>Temperament:</b> {dog.temperament}
      </p>
    </div>
  );
}