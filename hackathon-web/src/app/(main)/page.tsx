import {BannerSection} from "@/widgets/main/BannerSection";
import {ServicesSection} from "@/widgets/main/ServicesSection";
import {NewsSection} from "@/widgets/main/NewsSection";
import {PartnersSection} from "@/widgets/main/Partners";
import {CoddBenefitsSection} from "@/widgets/main/CoddBenefitsSection";

export default function Home() {
    return (
        <div className="min-h-screen">
            <BannerSection/>
            <CoddBenefitsSection/>
            <ServicesSection/>
            {/* <NewsSection/> */}
            <PartnersSection/>
        </div>
    );
}
