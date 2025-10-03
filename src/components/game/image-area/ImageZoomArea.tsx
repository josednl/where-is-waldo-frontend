import React, { useRef, useState, useEffect } from "react";
import ContextMenu from "components/game/context-menu/ContextMenu";
import { Character } from '@/types/Characters';

type Props = {
  imageUrl: string;
  characters: Character[];
};

type CharacterWithFound = Character & { found: boolean };

const ImageZoomArea = ({ imageUrl, characters }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [contextMenu, setContextMenu] = useState<{
    visible: boolean;
    x: number;
    y: number;
    imageX: number;
    imageY: number;
  } | null>(null);
  const [charactersData, setCharactersData] = useState<CharacterWithFound[]>(
    characters.map((char) => ({ ...char, found: false }))
  );

  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const lastOffset = useRef({ x: 0, y: 0 });
  const imgRef = useRef<HTMLImageElement>(null);

  const MIN_SCALE = 0.1;
  const MAX_SCALE = 3;
  const SCALE_STEP = 0.1;
  useEffect(() => {
    const allFound = charactersData.every((char) => char.found);
    if (allFound) {
      alert("You have found all the characters!");
    }
  }, [charactersData]);


  const centerImage = () => {
    const container = containerRef.current;
    const image = imgRef.current;
    if (!container || !image) return;

    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;
    const imageWidth = image.naturalWidth;
    const imageHeight = image.naturalHeight;

    const scaleX = containerWidth / imageWidth;
    const scaleY = containerHeight / imageHeight;
    const fitScale = Math.min(scaleX, scaleY);

    const offsetX = (containerWidth - imageWidth * fitScale) / 2;
    const offsetY = (containerHeight - imageHeight * fitScale) / 2;

    setScale(fitScale);
    setOffset({ x: offsetX, y: offsetY });
    lastOffset.current = { x: offsetX, y: offsetY };
  };

  const handleWheel = (e: React.WheelEvent) => {
    const zoomIn = e.deltaY < 0;
    const newScale = Math.min(
      Math.max(scale + (zoomIn ? SCALE_STEP : -SCALE_STEP), MIN_SCALE),
      MAX_SCALE
    );

    if (newScale === scale) return;

    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const ratio = newScale / scale;

    const newOffset = {
      x: mouseX - (mouseX - offset.x) * ratio,
      y: mouseY - (mouseY - offset.y) * ratio,
    };

    setScale(newScale);
    setOffset(newOffset);
    lastOffset.current = newOffset;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 2) return;
    e.preventDefault();
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    containerRef.current?.style.setProperty("cursor", "grabbing");
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !dragStart.current) return;

    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;

    const newOffset = {
      x: lastOffset.current.x + dx,
      y: lastOffset.current.y + dy,
    };

    setOffset(newOffset);
  };

  const handleMouseUp = () => {
    if (isDragging) {
      lastOffset.current = offset;
      setIsDragging(false);
      dragStart.current = null;
      containerRef.current?.style.setProperty("cursor", "grab");
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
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

    console.log("Coordinates relative to the image:", {
      x: Math.round(imageX),
      y: Math.round(imageY),
    });
  };

  const handleSelectCharacter = (selectedName: string) => {
    if (!contextMenu) return;

    const { imageX, imageY } = contextMenu;

    const matchedCharacter = findCharacterAt(imageX, imageY);

    if (matchedCharacter) {
      if (matchedCharacter.name === selectedName) {
        console.log(`Correct! You found ${selectedName}`);

        setCharactersData((prev) =>
          prev.map((char) =>
            char.name === selectedName ? { ...char, found: true } : char
          )
        );
      } else {
        console.log(`Wrong! That's ${matchedCharacter.name}, not ${selectedName}`);
      }
    } else {
      console.log(`No character at that location.`);
    }

    setContextMenu(null);
  };

  const handleClickOutside = () => {
    if (contextMenu?.visible) {
      setContextMenu(null);
    }
  };

  const findCharacterAt = (x: number, y: number): Character | null => {
    for (const character of charactersData) {
      const area = character.area!;

      const minX = Math.min(...area.map((p) => p.x));
      const maxX = Math.max(...area.map((p) => p.x));
      const minY = Math.min(...area.map((p) => p.y));
      const maxY = Math.max(...area.map((p) => p.y));

      const withinX = x >= minX && x <= maxX;
      const withinY = y >= minY && y <= maxY;

      if (withinX && withinY) {
        return character;
      }
    }
    return null;
  };


  return (
    <div className="relative w-full h-full" onClick={handleClickOutside}>
      <button
        onClick={centerImage}
        className="absolute top-2 right-2 z-10 px-3 py-2 bg-white border border-gray-300 rounded cursor-pointer shadow hover:bg-gray-100 transition"
      >
        Center image
      </button>

      <div
        ref={containerRef}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onContextMenu={handleContextMenu}
        className="relative w-full h-full overflow-hidden select-none cursor-grab"
      >
        <img
          ref={imgRef}
          src={imageUrl}
          alt="zoomable"
          onLoad={centerImage}
          className="block pointer-events-none"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
            transformOrigin: "top left",
            transition: isDragging ? "none" : "transform 0.05s linear",
          }}
          draggable={false}
        />
      </div>
      {contextMenu?.visible && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          options={charactersData.filter((char) => !char.found).map((char) => char)}
          onSelect={handleSelectCharacter}
        />
      )}
      {charactersData.map((char) => {
        const [tl, tr, br, bl] = char.area!;
        const x = Math.min(tl.x, tr.x, br.x, bl.x);
        const y = Math.min(tl.y, tr.y, br.y, bl.y);
        const width = Math.max(tl.x, tr.x, br.x, bl.x) - x;
        const height = Math.max(tl.y, tr.y, br.y, bl.y) - y;

        return (
          <div
            key={char.name}
            className="absolute border-2"
            style={{
              borderColor: char.found ? "green" : "red",
              opacity: 0.4,
              pointerEvents: "none",
              top: offset.y + y * scale,
              left: offset.x + x * scale,
              width: width * scale,
              height: height * scale,
            }}
          />
        );
      })}
    </div>
  );
};

export default ImageZoomArea;
