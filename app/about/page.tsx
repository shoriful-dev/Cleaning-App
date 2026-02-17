'use client'

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer";
import About from "@/components/About";
import ExpertTeam from "@/components/ExpertTeam";
import SectionHeading from "@/components/SectionHeading";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <div className="pt-32 pb-20">
                <div className="max-w-292.5 w-full mx-auto px-4 xl:px-0 mb-20 text-center">
                    <SectionHeading 
                        title="About Our Company" 
                        subtitle="Who We Are" 
                        description="Learn more about our mission, our values, and the expert team dedicated to making your space shine."
                    />
                </div>
                <About />
                <ExpertTeam />
            </div>
            <Footer />
        </main>
    );
}
