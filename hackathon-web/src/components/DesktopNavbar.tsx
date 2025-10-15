import Link from "next/link";
import {NavbarProps} from "@/types/main";

/**
 * Компонент навигационного меню в десктопном отображении.
 * @param pathname - часть url после доменного имени.
 * @param navItems - массив навигационных элементов типа NavItem.
 */
function DesktopNavbar({ pathname, navItems }: NavbarProps) {
    return (
        <nav className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => {
                if (item.label === "Войти") {
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="px-4 py-2 bg-gray-100 text-gray-600 rounded-md font-medium hover:bg-gray-200 transition-colors"
                        >
                            {item.label}
                        </Link>
                    );
                }

                const isActive = pathname === item.href;
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`transition-colors ${
                            isActive
                                ? "text-primary font-medium"
                                : "text-gray-700 hover:text-primary"
                        }`}
                    >
                        {item.label}
                    </Link>
                );
            })}
        </nav>
    );
}

export { DesktopNavbar };
