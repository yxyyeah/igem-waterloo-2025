// types.ts
export type Person = {
  name: string;
  photo: string; // URL or local path to image
};

export function PersonCard({ name, photo }: Person) {
  return (
    <div className="flex flex-col items-center bg-white/10 p-4 rounded-xl shadow-md w-full aspect-square hover:scale-105 transition-transform duration-200">
      <img
        src={photo}
        alt={name}
        className="w-[80%] aspect-square object-cover rounded-2xl border-4 border-white/30 mb-3"
      />
      <div className="text-lg font-semibold text-[#000080] text-center">
        {name}
      </div>
    </div>
  );
}
