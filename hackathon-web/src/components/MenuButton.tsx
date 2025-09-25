import Button from "@/ui/Button";
import {Menu} from "lucide-react";

// TODO реализовать функционал раскрытия кноки в дропбокс с выбором страницы (типы страниц представлены в @/types/main.d)
export default function MenuButton() {
    return (
        <Button type="button" className={"lg:hidden rounded-xs bg-white border border-gray-300 p-1"}>
            <Menu className="w-5 h-5 text-black" />
        </Button>
    );
}