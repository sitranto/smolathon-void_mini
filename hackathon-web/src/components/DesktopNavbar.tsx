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