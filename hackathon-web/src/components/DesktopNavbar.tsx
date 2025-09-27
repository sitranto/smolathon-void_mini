import Link from "next/link";

interface NavItem {
    href: string;
    label: string;
}

interface DesktopNavbarProps {
    pathname: string;
    navItems: NavItem[];
}

export default function DesktopNavbar({ pathname, navItems }: DesktopNavbarProps) {
    return (
        <nav className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => {
                // Особая обработка для "Редактор"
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

                // Обычные пункты меню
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