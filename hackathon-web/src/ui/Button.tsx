interface ButtonProps {
    text: string;
    type: "submit" | "reset" | "button";
    onClick?: () => void;
    width: number;
    height: number;
}

const BaseButtonClass = "bg-[var(--accent)] rounded-lg cursor-pointer text-white";

/**
 * UI элемент функциональной кнопки
 * @param text - Текст, отображаемый на кнопке
 * @param type - Тип кнопки
 * @param onClick - Callback, отрабатывающий по событию нажатия на кнопку
 * @param height - Высота элемента
 * @param width - Ширина элемента
 */
export default function Button({ text, type, onClick, height, width}: ButtonProps) {
    const ButtonHeight = height;
    const ButtonWidth = width;

    return (
        <button type={type} onClick={onClick} className={`${BaseButtonClass} w-[${ButtonWidth}px] h-[${ButtonHeight}px]`}>
            {text}
        </button>
    );
};