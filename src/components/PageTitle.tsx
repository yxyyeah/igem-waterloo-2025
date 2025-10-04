import WaterDrop from "../assets/waterdrop.svg?react";

export default function PageTitle({ title }: { title: string }) {
  return (
    <div className="relative flex flex-col items-center justify-center">
      <div className="flex items-center justify-center text-4xl md:text-6xl lg:text-8xl font-bold gap-[5%] w-full pt-[5%] pb-[3%]">
        <WaterDrop className="w-10 md:w-20 lg:w-30 h-auto" />
        <span className="drop-shadow-[0_3px_4px_white]">{title}</span>
      </div>
    </div>
  );
}
