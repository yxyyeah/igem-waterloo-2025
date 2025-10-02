// types.ts
export type Person = {
  name: string;
  photo: string; // URL or local path to image
  lead?: boolean; // Optional: indicates if the person is a lead
};

export function PersonCard({ name, photo, lead = false }: Person) {
  return (
    <div className="flex flex-col items-center bg-white/10 p-4 rounded-xl shadow-md w-full aspect-square hover:scale-105 transition-transform duration-200">
      <img
        src={photo}
        alt={name}
        className={`w-[80%] aspect-square object-cover rounded-2xl border-4 border-white/30 mb-3 ${name === "Brian Ingalls" || name === "Marc Aucoin" || name === "Trevor Charles" || name === "Valerie Ward" ? "object-[50%_20%]" : ""}`}
      />
      <div className="text-lg font-semibold text-[#000080] text-center">
        {name}
      </div>
      {lead && (
        <div className="mt-1 px-2 py-1 text-xs font-bold rounded-full text-[#6495ED]">
          Lead
        </div>
      )}
      {name === "Madison Thomas" && (
        <div className="mt-1 px-2 py-1 text-xs font-bold rounded-full text-[#6495ED]">
          Student Advisor
        </div>
      )}
      {name === "Brian Ingalls" && (
        <div className="mt-1 px-2 py-1 text-xs font-bold rounded-full text-[#6495ED]">
          Applied Mathematics
        </div>
      )}
      {name === "Marc Aucoin" && (
        <div className="mt-1 px-2 py-1 text-xs font-bold rounded-full text-[#6495ED]">
          Chemical Engineering
        </div>
      )}
      {name === "Trevor Charles" && (
        <div className="mt-1 px-2 py-1 text-xs font-bold rounded-full text-[#6495ED]">
          Biology
        </div>
      )}
      {name === "Valerie Ward" && (
        <div className="mt-1 px-2 py-1 text-xs font-bold rounded-full text-[#6495ED]">
          Chemical Engineering
        </div>
      )}
    </div>
  );
}
