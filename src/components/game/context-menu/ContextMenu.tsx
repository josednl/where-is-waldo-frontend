import { Characters } from "@/types/Characters";

type Props = {
  x: number;
  y: number;
  options: Characters[];
  onSelect: (option: Characters) => void;
};

const ContextMenu = ({ x, y, options, onSelect }: Props) => {
  return (
    <ul
      className="absolute z-30 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl overflow-hidden animate-fade-in"
      style={{ top: y, left: x }}
      role="menu"
    >
      {options.map((opt) => (
        <li
          key={opt.id}
          role="menuitem"
          className="px-4 py-2 text-sm text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors"
          onClick={() => onSelect(opt)}
        >
          {opt.name}
        </li>
      ))}
    </ul>
  );
};

export default ContextMenu;
