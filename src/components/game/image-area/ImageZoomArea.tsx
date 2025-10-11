import React, { useState, useCallback, useEffect, RefObject } from 'react';
import ZoomableImage from 'components/game/image-area/ZoomableImage';
import CharacterAreas from 'components/game/image-area/CharacterAreas';
import ContextMenu from 'components/game/context-menu/ContextMenu';
import { Characters } from '@/types/Characters';
import axiosInstance from '@/services/axiosInstance';
import { AlertCircle } from 'lucide-react';

type Props = {
  slug: string;
  imageUrl: string;
  charactersData: any[];
  characterAreas: {
    id: string;
    name: string;
    top: number;
    left: number;
    width: number;
    height: number;
    borderColor: string;
    found: boolean;
  }[];
  markCharacterFound: (id: string) => void;
  onAllFound?: () => void;
  containerRef: RefObject<HTMLDivElement | null>;
  imgRef: RefObject<HTMLImageElement | null>;
  offset: { x: number; y: number };
  scale: number;
  zoomPanHandlers: {
    handleWheel: (e: React.WheelEvent) => void;
    handleMouseDown: (e: React.MouseEvent) => void;
    handleMouseMove: (e: React.MouseEvent) => void;
    handleMouseUp: (e: React.MouseEvent) => void;
    centerImage: () => void;
  };
};

const LONG_PRESS_DURATION = 600;

const ImageZoomArea = ({
  slug,
  imageUrl,
  charactersData,
  characterAreas,
  markCharacterFound,
  onAllFound,
  containerRef,
  imgRef,
  offset,
  scale,
  zoomPanHandlers,
}: Props) => {
  const [contextMenu, setContextMenu] = useState<{
    visible: boolean;
    x: number;
    y: number;
    imageX: number;
    imageY: number;
  } | null>(null);
  const [showError, setShowError] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const longPressTimeout = React.useRef<number | null>(null);

  useEffect(() => {
    const allFound = charactersData.every(char => char.found);
    if (allFound) {
      onAllFound?.();
    }
  }, [charactersData, onAllFound]);

  const getImageCoordinates = useCallback(
    (clientX: number, clientY: number) => {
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
    },
    [containerRef, offset, scale]
  );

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

      if (import.meta.env.DEV) {
        console.log('Coordinates relative to the image:', {
          x: Math.round(coords.imageX),
          y: Math.round(coords.imageY),
        });
      }
    },
    [getImageCoordinates]
  );

  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if (e.touches.length > 1) {
        // Si hay más de un dedo (pinch para zoom), cancelar
        if (longPressTimeout.current) {
          clearTimeout(longPressTimeout.current);
          longPressTimeout.current = null;
        }
        return;
      }

      const touch = e.touches[0];
      const coords = getImageCoordinates(touch.clientX, touch.clientY);
      if (!coords) return;

      // Inicia temporizador de long press
      longPressTimeout.current = window.setTimeout(() => {
        setContextMenu({
          visible: true,
          x: coords.clickX,
          y: coords.clickY,
          imageX: coords.imageX,
          imageY: coords.imageY,
        });
      }, LONG_PRESS_DURATION);
    },
    [getImageCoordinates]
  );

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
          if (import.meta.env.DEV) {
            console.log(`Correct! You found ${selectedCharacter.name}`);
          }
          markCharacterFound(selectedCharacter.id);
        } else {
          if (import.meta.env.DEV) {
            console.log(`Wrong! That's ${actualCharacter}, not ${selectedCharacter.name}`);
          }
          setShowError({
            x: contextMenu.x,
            y: contextMenu.y,
          });

          setTimeout(() => {
            setShowError(null);
          }, 2000);
        }
      } catch (error) {
        console.error('Error validating character', error);
      }

      setContextMenu(null);
    },
    [contextMenu, markCharacterFound, slug]
  );

  const handleClickOutside = useCallback(() => {
    if (contextMenu?.visible) {
      setContextMenu(null);
    }
  }, [contextMenu]);

  return (
    <div
      className="relative w-full h-full select-none touch-none"
      onClick={handleClickOutside}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchMove={() => {
        if (longPressTimeout.current) {
          clearTimeout(longPressTimeout.current);
          longPressTimeout.current = null;
        }
      }}
      onContextMenu={(e) => e.preventDefault()}
      aria-label="Game image zoom area"
    >
      <ZoomableImage
        imageUrl={imageUrl}
        containerRef={containerRef}
        imgRef={imgRef}
        offset={offset}
        scale={scale}
        handleWheel={zoomPanHandlers.handleWheel}
        handleMouseDown={zoomPanHandlers.handleMouseDown}
        handleMouseMove={zoomPanHandlers.handleMouseMove}
        handleMouseUp={zoomPanHandlers.handleMouseUp}
        handleContextMenu={handleContextMenu}
        centerImage={zoomPanHandlers.centerImage}
      />

      {contextMenu?.visible && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          options={charactersData.filter(char => !char.found)}
          onSelect={handleSelectCharacter}
        />
      )}
      {showError && (
        <div
          className="absolute z-30 flex flex-col items-center border border-red-300 dark:border-red-600 rounded-lg px-4 py-3 backdrop-blur-sm bg-white/30 dark:bg-gray-800/30 shadow-xl max-w-xs text-center transition-opacity duration-200 ease-out animate-fade-in"
          style={{ top: showError.y, left: showError.x }}
          role="alert"
        >
          <AlertCircle className="text-red-600 dark:text-red-400 w-6 h-6 mb-1" aria-hidden="true" />
          <span className="text-xs text-red-700 dark:text-red-300 font-semibold drop-shadow-sm">
            Invalid selection
          </span>
        </div>
      )}

      <CharacterAreas areas={characterAreas} />
    </div>
  );
};

export default ImageZoomArea;
