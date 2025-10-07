import { Characters } from '@/types/Characters'; 

type Props = {
    x: number;
    y: number;
    options: Characters[];
    onSelect: (option: string) => void;
}

const ContextMenu = ({ x, y, options, onSelect }: Props) => {
    return (
        <ul className="absolute z-20 bg-white border border-gray-300 rounded shadow-md" style={{ top: y, left: x}}>
            {options.map((opt) => (
                <li key={opt.name} className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={() => onSelect(opt.name)}>
                    {opt.name}
                </li>
            ))}
        </ul>
    )
}

export default ContextMenu;
