import { useState, useRef, useCallback, useEffect } from 'react';

type Offset = { x: number; y: number };

export const useZoomPan = (
  containerRef: React.RefObject<HTMLDivElement | null>,
  imgRef: React.RefObject<HTMLImageElement | null>
) => {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });

  const isDragging = useRef(false);
  const dragStart = useRef<Offset | null>(null);
  const lastOffset = useRef<Offset>({ x: 0, y: 0 });

  const pinchStartDistance = useRef<number | null>(null);
  const lastScale = useRef<number>(1);

  const MIN_SCALE = 0.1;
  const MAX_SCALE = 3;
  const SCALE_STEP = 0.1;
  const fitScaleRef = useRef<number>(1);
  const longPressTimeout = useRef<number | null>(null);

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
    fitScaleRef.current = fitScale;

    const offsetX = (containerWidth - imageWidth * fitScale) / 2;
    const offsetY = (containerHeight - imageHeight * fitScale) / 2;

    setScale(fitScale);
    setOffset({ x: offsetX, y: offsetY });
    lastOffset.current = { x: offsetX, y: offsetY };
    lastScale.current = fitScale;
  }, []);

  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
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
      lastScale.current = newScale;
    },
    [scale, offset]
  );

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button === 2) return;
    isDragging.current = true;
    dragStart.current = { x: e.clientX, y: e.clientY };
    containerRef.current?.style.setProperty('cursor', 'grabbing');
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
      containerRef.current?.style.setProperty('cursor', 'grab');
    }
  }, [offset]);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    if (e.touches.length === 2) {
      const dist = getDistance(e.touches);
      pinchStartDistance.current = dist;
      if (longPressTimeout.current) {
        clearTimeout(longPressTimeout.current);
        longPressTimeout.current = null;
      }
    } else if (e.touches.length === 1) {
      dragStart.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };

      longPressTimeout.current = window.setTimeout(() => {
    }, 500);
    }
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (e.touches.length === 2) {
      const newDist = getDistance(e.touches);
      if (pinchStartDistance.current == null) {
        pinchStartDistance.current = newDist;
        return;
      }

      const scaleChange = newDist / pinchStartDistance.current;
      let newScale = lastScale.current * scaleChange;
      newScale = Math.max(fitScaleRef.current, Math.min(MAX_SCALE, newScale));

      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();

      const centerX = (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left;
      const centerY = (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top;

      const ratio = newScale / lastScale.current;

      const newOffset = {
        x: centerX - (centerX - lastOffset.current.x) * ratio,
        y: centerY - (centerY - lastOffset.current.y) * ratio,
      };

      setScale(newScale);
      setOffset(newOffset);
    } else if (e.touches.length === 1 && dragStart.current) {
      const dx = e.touches[0].clientX - dragStart.current.x;
      const dy = e.touches[0].clientY - dragStart.current.y;

      const newOffset = {
        x: lastOffset.current.x + dx,
        y: lastOffset.current.y + dy,
      };

      setOffset(newOffset);
    }
  }, []);

  const handleTouchEnd = useCallback(() => {
    lastOffset.current = offset;
    lastScale.current = scale;
    pinchStartDistance.current = null;
    dragStart.current = null;
  }, [offset, scale]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('touchstart', handleTouchStart, { passive: false });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd);

    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleTouchStart, handleTouchMove, handleTouchEnd]);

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

function getDistance(touches: TouchList) {
  const dx = touches[0].clientX - touches[1].clientX;
  const dy = touches[0].clientY - touches[1].clientY;
  return Math.sqrt(dx * dx + dy * dy);
}
