import { Characters } from './Characters';

export type GameData = {
  id: string;
  name: string;
  slug: string;
  author: string;
  imageUrl: string;
  difficulty: string;
  characters: Characters[];
};
