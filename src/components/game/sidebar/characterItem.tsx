import { Characters } from "@/types/Characters";

type Props = {
  character: Characters;
};

const CharacterItem = ({ character }: Props) => {
  return (
    <div className="flex items-center mb-2.5">
      <img
        src={character.img}
        alt={character.name}
        className="w-10 h-10 mr-2.5 rounded-3xl"
      />
      <span>{character.name}</span>
    </div>
  );
};

export default CharacterItem;
