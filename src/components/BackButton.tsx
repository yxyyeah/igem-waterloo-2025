import { useNavigate } from "react-router-dom";

type BackButtonProps = {
  path?: string;
  onBack?: () => void;
};

export default function BackButton({ path, onBack }: BackButtonProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onBack) {
      onBack();
    } else if (path) {
      navigate(path);
    }
  };

  return (
    <div className="absolute top-[10%] left-0 p-3 flex flex-col items-center justify-center">
      <button
        onClick={handleClick}
        className="text-xs px-3 py-1 rounded bg-gray-700 text-white hover:bg-gray-600 opacity-50"
        aria-label="Back"
      >
        &lt; Back
      </button>
    </div>
  );
}
