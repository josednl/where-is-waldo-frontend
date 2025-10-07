import React, { useRef, useState, useCallback, useEffect } from "react";
import ZoomableImage from "components/game/image-area/ZoomableImage";
import CharacterAreas from "components/game/image-area/CharacterAreas";
import { useCharacterData } from "@/hooks/useCharacterData";
import ContextMenu from "components/game/context-menu/ContextMenu";
import { Characters } from "@/types/Characters";
import { useZoomPan } from "@/hooks/useZoomPan";

type Props = {
  imageUrl: string;
  characters: Characters[];
};

const ImageZoomArea = ({ imageUrl, characters }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const {
    scale,
    offset,
    centerImage,
    handleWheel,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
  } = useZoomPan(containerRef, imgRef);

  const {
    charactersData,
    markCharacterFound,
    findCharacterAt,
    characterAreas,
  } = useCharacterData(characters, scale, offset);

  const [contextMenu, setContextMenu] = useState<{
    visible: boolean;
    x: number;
    y: number;
    imageX: number;
    imageY: number;
  } | null>(null);

  useEffect(() => {
    const allFound = charactersData.every((char) => char.found);
    if (allFound) {
      alert("You have found all the characters!");
    }
  }, [charactersData]);

  const handleContextMenu = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      const imageX = (clickX - offset.x) / scale;
      const imageY = (clickY - offset.y) / scale;

      setContextMenu({
        visible: true,
        x: clickX,
        y: clickY,
        imageX,
        imageY,
      });
      console.log("Coordinates relative to the image:", { x: Math.round(imageX), y: Math.round(imageY), });
    },
    [offset, scale]
  );

  const handleSelectCharacter = useCallback(
    (selectedName: string) => {
      if (!contextMenu) return;
      const { imageX, imageY } = contextMenu;

      const matchedCharacter = findCharacterAt(imageX, imageY);
      if (matchedCharacter) {
        if (matchedCharacter.name === selectedName) {
          console.log(`Correct! You found ${selectedName}`);
          markCharacterFound(selectedName);
        } else {
          console.log(`Wrong! That's ${matchedCharacter.name}, not ${selectedName}`);
        }
      } else {
        console.log("No character at that location.");
      }

      setContextMenu(null);
    },
    [contextMenu, findCharacterAt, markCharacterFound]
  );

  const handleClickOutside = () => {
    if (contextMenu?.visible) setContextMenu(null);
  };

  return (
    <div className="relative w-full h-full" onClick={handleClickOutside}>
      <button
        onClick={centerImage}
        className="absolute top-2 right-2 z-10 px-3 py-2 bg-white border border-gray-300 rounded cursor-pointer shadow hover:bg-gray-100 transition"
      >
        Center image
      </button>

      <ZoomableImage
        imageUrl={imageUrl}
        containerRef={containerRef}
        imgRef={imgRef}
        offset={offset}
        scale={scale}
        handleWheel={handleWheel}
        handleMouseDown={handleMouseDown}
        handleMouseMove={handleMouseMove}
        handleMouseUp={handleMouseUp}
        handleContextMenu={handleContextMenu}
        centerImage={centerImage}
      />

      {contextMenu?.visible && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          options={charactersData.filter((char) => !char.found)}
          onSelect={handleSelectCharacter}
        />
      )}

      <CharacterAreas areas={characterAreas} />
    </div>
  );
};

export default ImageZoomArea;
