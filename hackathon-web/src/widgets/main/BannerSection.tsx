import Image from "next/image";
import Section from "@/components/main/Section";

export function BannerSection() {
    return (
        <section className="relative">
            {/* Hero Banner */}
            <div className="relative h-[500px] bg-gradient-to-r from-primary/70 to-primary/50 overflow-hidden">
                <div className="absolute inset-0">
                    <Image
                        src="/Main/banner.png"
                        alt="Дорожная инфраструктура Смоленска"
                        width={1920}
                        height={500}
                        className="w-full h-full object-cover mix-blend-overlay"
                    />
                </div>

                <div className="relative container mx-auto px-4 h-full flex items-center">
                    <div className="text-white max-w-2xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            Центр организации дорожного движения в Смоленске
                        </h1>
                        <p className="text-xl mb-8 text-white/90">
                            Обеспечиваем безопасность и эффективность дорожного движения,
                            координируем транспортные потоки и развиваем инфраструктуру города
                        </p>
                    </div>
                </div>
            </div>

            <Section/>
        </section>
    );
}