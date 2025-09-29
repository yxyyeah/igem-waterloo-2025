import { createContext, useContext, useState, ReactNode } from "react";

type BackgroundContextType = {
  color: string;
  setColor: (c: string) => void;
};

const BackgroundColorContext = createContext<BackgroundContextType | undefined>(
  undefined,
);

export const BackgroundColorProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [color, setColor] = useState("#112031"); // default

  return (
    <BackgroundColorContext.Provider value={{ color, setColor }}>
      {children}
    </BackgroundColorContext.Provider>
  );
};

export const useBackgroundColor = () => {
  const ctx = useContext(BackgroundColorContext);
  if (!ctx) {
    throw new Error(
      "useBackgroundColor must be used inside BackgroundColorProvider",
    );
  }
  return ctx;
};
