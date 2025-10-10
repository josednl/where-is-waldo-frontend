import React from "react";

type Props = {
  imageUrl: string;
  containerRef: React.RefObject<HTMLDivElement | null>;
  imgRef: React.RefObject<HTMLImageElement | null>;
  offset: { x: number; y: number };
  scale: number;
  handleWheel: (e: React.WheelEvent) => void;
  handleMouseDown: (e: React.MouseEvent) => void;
  handleMouseMove: (e: React.MouseEvent) => void;
  handleMouseUp: (e: React.MouseEvent) => void;
  handleContextMenu: (e: React.MouseEvent) => void;
  centerImage: () => void;
};

const ZoomableImage = ({
  imageUrl,
  containerRef,
  imgRef,
  offset,
  scale,
  handleWheel,
  handleMouseDown,
  handleMouseMove,
  handleMouseUp,
  handleContextMenu,
  centerImage,
}: Props) => (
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
        transition: "transform 0.05s linear",
        width: "auto",
        height: "auto",
        maxHeight: "none",
        maxWidth: "none",
        display: "block",
      }}
      draggable={false}
      onError={() => console.error("Image failed to load")}
    />
  </div>
);

export default ZoomableImage;
