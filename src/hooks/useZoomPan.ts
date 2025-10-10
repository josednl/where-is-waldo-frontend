import { useState, useRef, useCallback } from "react";

type Offset = { x: number; y: number };

export const useZoomPan = (
  containerRef: React.RefObject<HTMLDivElement | null>,
  imgRef: React.RefObject<HTMLImageElement | null>,
) => {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });

  const isDragging = useRef(false);
  const dragStart = useRef<Offset | null>(null);
  const lastOffset = useRef<Offset>({ x: 0, y: 0 });

  const MIN_SCALE = 0.1;
  const MAX_SCALE = 3;
  const SCALE_STEP = 0.1;

  const centerImage = useCallback(() => {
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
  }, []);

  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      const zoomIn = e.deltaY < 0;
      const newScale = Math.min(
        Math.max(scale + (zoomIn ? SCALE_STEP : -SCALE_STEP), MIN_SCALE),
        MAX_SCALE,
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
    },
    [scale, offset],
  );

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button === 2) return;
    e.preventDefault();
    isDragging.current = true;
    dragStart.current = { x: e.clientX, y: e.clientY };
    containerRef.current?.style.setProperty("cursor", "grabbing");
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging.current || !dragStart.current) return;

    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;

    const newOffset = {
      x: lastOffset.current.x + dx,
      y: lastOffset.current.y + dy,
    };

    setOffset(newOffset);
  }, []);

  const handleMouseUp = useCallback(() => {
    if (isDragging.current) {
      lastOffset.current = offset;
      isDragging.current = false;
      dragStart.current = null;
      containerRef.current?.style.setProperty("cursor", "grab");
    }
  }, [offset]);

  return {
    scale,
    offset,
    centerImage,
    handleWheel,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
  };
};
