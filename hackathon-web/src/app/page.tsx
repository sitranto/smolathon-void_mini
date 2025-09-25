import {HeroSection} from "@/widgets/main/HeroSection";
import {ServicesSection} from "@/widgets/services/ServicesSection";
import {NewsSection} from "@/widgets/news/NewsSection";
import {PartnersSection} from "@/widgets/main/Partners";

export default function Home() {
    return (
        <div className="min-h-screen">
            <HeroSection/>
            <ServicesSection/>
            <NewsSection/>
            <PartnersSection/>
        </div>
    );
}
