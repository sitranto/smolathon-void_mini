"use client";

interface ButtonProps {
    children: string | React.ReactNode;
    type: "submit" | "reset" | "button";
    onClick?: () => void;
    className?: string;
    disabled?: boolean;
}


const BaseButtonClass = "bg-[var(--color-primary)] rounded-lg cursor-pointer text-white";

/**
 * UI элемент функциональной кнопки
 * @param text - Текст, отображаемый на кнопке
 * @param type - Тип кнопки
 * @param onClick - Callback, отрабатывающий по событию нажатия на кнопку
 * @param className - Необязательный параметр, необходимый для добавления доп стилей
 */
export default function Button({ children, type, onClick, className, disabled}: ButtonProps) {

    return (
        <button type={type} onClick={onClick} className={`${BaseButtonClass} ${className}`} disabled={disabled}>
            {children}
        </button>
    );
};