import {BannerSection} from "@/widgets/main/BannerSection";
import {ServicesSection} from "@/widgets/main/ServicesSection";
import {NewsSection} from "@/widgets/main/NewsSection";
import {PartnersSection} from "@/widgets/main/Partners";

export default function Home() {
    return (
        <div className="min-h-screen">
            <BannerSection/>
            <ServicesSection/>
            {/* <NewsSection/> */}
            <PartnersSection/>
        </div>
    );
}
