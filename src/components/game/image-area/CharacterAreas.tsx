import { CheckCircle } from "lucide-react";

type Area = {
  id: string;
  name: string;
  top: number;
  left: number;
  width: number;
  height: number;
  borderColor: string;
  found: boolean;
};

type CharacterAreaProps = {
  areas: Area[];
};

const CharacterAreas = ({ areas }: CharacterAreaProps) => {
  return (
    <>
      {areas
        .filter((area) => area.found)
        .map((area) => (
          <div
            key={area.id}
            role="presentation"
            aria-hidden="true"
            className="absolute pointer-events-none animate-marker"
            style={{
              top: area.top,
              left: area.left,
              width: area.width,
              height: area.height,
              border: `3px solid ${area.borderColor}`,
              boxShadow: `0 0 0 4px ${area.borderColor}33`,
              backgroundColor: `${area.borderColor}22`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              willChange: "transform, top, left",
            }}
          >
            <CheckCircle className="w-6 h-6 text-green-500 drop-shadow-md" />
          </div>
        ))}
    </>
  );
};

export default CharacterAreas;
