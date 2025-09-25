import {BannerSection} from "@/widgets/main/BannerSection";
import {ServicesSection} from "@/widgets/services/ServicesSection";
import {NewsSection} from "@/widgets/news/NewsSection";
import {PartnersSection} from "@/widgets/main/Partners";

export default function Home() {
    return (
        <div className="min-h-screen">
            <BannerSection/>
            <ServicesSection/>
            <NewsSection/>
            <PartnersSection/>
        </div>
    );
}
