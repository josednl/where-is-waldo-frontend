import { useState, useCallback, useMemo } from "react";
import { Characters } from "@/types/Characters";

export const useGameHUD = (characters: (Characters & { found: boolean })[]) => {
  const [isVisible, setIsVisible] = useState(true);
  const toggleVisibility = useCallback(() => setIsVisible((v) => !v), []);

  const { foundCount, totalCount } = useMemo(() => {
    const total = characters.length;
    const found = characters.filter((c) => c.found).length;
    return { foundCount: found, totalCount: total };
  }, [characters]);

  return { isVisible, toggleVisibility, foundCount, totalCount };
};
