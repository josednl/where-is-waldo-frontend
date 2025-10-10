import React, { useRef, useState, useCallback, useEffect } from "react";
import ZoomableImage from "components/game/image-area/ZoomableImage";
import CharacterAreas from "components/game/image-area/CharacterAreas";
import { useCharacterData } from "@/hooks/useCharacterData";
import ContextMenu from "components/game/context-menu/ContextMenu";
import { Characters } from "@/types/Characters";
import { useZoomPan } from "@/hooks/useZoomPan";
import axiosInstance from "@/services/axiosInstance";

type Props = {
  slug: string;
  imageUrl: string;
  characters: Characters[];
  onAllFound?: () => void;
};

const ImageZoomArea = ({ slug, imageUrl, characters, onAllFound }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const longPressTimeout = useRef<number | null>(null);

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
      onAllFound?.();
    }
  }, [charactersData, onAllFound]);

  const getImageCoordinates = useCallback((clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return null;

    const clickX = clientX - rect.left;
    const clickY = clientY - rect.top;

    return {
      clickX,
      clickY,
      imageX: (clickX - offset.x) / scale,
      imageY: (clickY - offset.y) / scale,
    };
  }, [offset, scale])

  const handleContextMenu = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      const coords = getImageCoordinates(e.clientX, e.clientY);
      if (!coords) return;

      setContextMenu({
        visible: true,
        x: coords.clickX,
        y: coords.clickY,
        imageX: coords.imageX,
        imageY: coords.imageY,
      });

      if (import.meta.env.NODE_ENV === "development") {
        console.log("Coordinates relative to the image:", {
          x: Math.round(coords.imageX),
          y: Math.round(coords.imageY),
        });
      }
    },
    [getImageCoordinates]
  );

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    const coords = getImageCoordinates(touch.clientX, touch.clientY);
    if (!coords) return;

    longPressTimeout.current = window.setTimeout(() => {
      setContextMenu({
        visible: true,
        x: coords.clickX,
        y: coords.clickY,
        imageX: coords.imageX,
        imageY: coords.imageY,
      });
    }, 600);
  }, [getImageCoordinates]);

  const handleTouchEnd = useCallback(() => {
    if (longPressTimeout.current) {
      clearTimeout(longPressTimeout.current);
      longPressTimeout.current = null;
    }
  }, []);

  const handleSelectCharacter = useCallback(
    async (selectedCharacter: Characters) => {
      if (!contextMenu) return;
      const { imageX, imageY } = contextMenu;

      try {
        const res = await axiosInstance.post(`/games/${slug}/validate`, {
          characterId: selectedCharacter.id,
          x: Math.round(imageX),
          y: Math.round(imageY),
        });

        const { success, actualCharacter } = res.data;

        if (success) {
          if (import.meta.env.NODE_ENV === "development") {
            console.log(`Correct! You found ${selectedCharacter.name}`);
          }
          markCharacterFound(selectedCharacter.id);
        } else {
          if (import.meta.env.NODE_ENV === "development") {
            console.log(`Wrong! That's ${actualCharacter}, not ${selectedCharacter.name}`);
          }
        }
      } catch (error) {
        console.error("Error validating character", error);
      }

      setContextMenu(null);
    },
    [contextMenu, markCharacterFound, slug]
  );

  const handleClickOutside = useCallback(() => {
    if (contextMenu?.visible) {
      setContextMenu(null);
    }
  }, [contextMenu?.visible]);

  return (
    <div className="relative w-full h-full" onClick={handleClickOutside} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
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
