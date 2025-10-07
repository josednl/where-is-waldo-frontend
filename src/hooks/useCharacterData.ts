import { useCallback, useMemo, useState } from "react";
import { Characters } from "@/types/Characters";

type CharacterWithFound = Characters & { found: boolean };

export const useCharacterData = (
  characters: Characters[],
  scale: number,
  offset: { x: number; y: number }
) => {
  const [charactersData, setCharactersData] = useState<CharacterWithFound[]>(() =>
    characters.map((char) => ({ ...char, found: false }))
  );

  const markCharacterFound = useCallback((name: string) => {
    setCharactersData((prev) =>
      prev.map((char) =>
        char.name === name ? { ...char, found: true } : char
      )
    );
  }, []);

  const findCharacterAt = useCallback(
    (x: number, y: number): Characters | null => {
      for (const character of charactersData) {
        const area = character.area;
        if (!area) continue;

        const minX = Math.min(...area.map((p) => p.x));
        const maxX = Math.max(...area.map((p) => p.x));
        const minY = Math.min(...area.map((p) => p.y));
        const maxY = Math.max(...area.map((p) => p.y));

        if (x >= minX && x <= maxX && y >= minY && y <= maxY) {
          return character;
        }
      }
      return null;
    },
    [charactersData]
  );

  const characterAreas = useMemo(() => {
    return charactersData.map((char) => {
      const [tl, tr, br, bl] = char.area!;
      const x = Math.min(tl.x, tr.x, br.x, bl.x);
      const y = Math.min(tl.y, tr.y, br.y, bl.y);
      const width = Math.max(tl.x, tr.x, br.x, bl.x) - x;
      const height = Math.max(tl.y, tr.y, br.y, bl.y) - y;

      return {
        ...char,
        top: offset.y + y * scale,
        left: offset.x + x * scale,
        width: width * scale,
        height: height * scale,
        borderColor: char.found ? "green" : "red",
      };
    });
  }, [charactersData, offset, scale]);

  return {
    charactersData,
    markCharacterFound,
    findCharacterAt,
    characterAreas,
  };
};
