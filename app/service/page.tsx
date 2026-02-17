'use client'

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer";
import ServiceSlider from "@/components/ServiceSlider";
import SectionHeading from "@/components/SectionHeading";
import { uiImages } from "@/constants/images";

const slides = [
    {
        image: uiImages.services1,
        title: 'Office Cleaning',
        description: "While we cna customize your cleaning plan to suit your needs, mos clients schedule regular cleaning services:"
    },
    {
        image: uiImages.services2,
        title: 'Spring Cleaning',
        description: "While we cna customize your cleaning plan to suit your needs, mos clients schedule regular cleaning services:"
    },
    {
        image: uiImages.services3,
        title: 'House Cleaning',
        description: "While we cna customize your cleaning plan to suit your needs, mos clients schedule regular cleaning services:"
    },
    {
        image: uiImages.services1,
        title: 'Deep Cleaning',
        description: "While we cna customize your cleaning plan to suit your needs, mos clients schedule regular cleaning services:"
    },
]

export default function ServicePage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <div className="pt-32 pb-20 px-4 xl:px-0">
                <div className="max-w-292.5 w-full mx-auto">
                    <SectionHeading 
                        title="Professional Cleaning Services" 
                        subtitle="Our Services" 
                        description="We provide a wide range of cleaning services tailored to your specific needs."
                    />
                    <div className="mt-16">
                        <ServiceSlider slides={slides} />
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
