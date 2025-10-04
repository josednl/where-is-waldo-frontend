import React from "react";

type CharacterAreaProps = {
  areas: {
    name: string;
    top: number;
    left: number;
    width: number;
    height: number;
    borderColor: string;
    found: boolean;
  }[];
};

const CharacterAreas = ({ areas }: CharacterAreaProps) => {
  return (
    <>
      {areas.filter(area => area.found).map((area) => (
        <div
          key={area.name}
          className="absolute border-2"
          style={{
            borderColor: area.borderColor,
            opacity: 0.4,
            pointerEvents: "none",
            top: area.top,
            left: area.left,
            width: area.width,
            height: area.height,
          }}
        />
      ))}
    </>
  );
};

export default CharacterAreas;
