'use client'

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer";
import BlogSlider from "@/components/BlogSlider";
import SectionHeading from "@/components/SectionHeading";
import { uiImages } from "@/constants/images";

const slides = [
    {
        image: uiImages.blog1,
        title: 'the best cleaning service in the world',
        description: "While we can customize your cleaning plan to suit your needs, most clients schedule regular cleaning services:",
        published: 'January 10, 2024'
    },
    {
        image: uiImages.blog2,
        title: 'how to clean your house in 5 minutes',
        description: "While we can customize your cleaning plan to suit your needs, most clients schedule regular cleaning services:",
        published: 'February 15, 2024'
    },
    {
        image: uiImages.blog3,
        title: 'tips for maintaining a spotless office',
        description: "While we can customize your cleaning plan to suit your needs, most clients schedule regular cleaning services:",
        published: 'March 20, 2024'
    },
    {
        image: uiImages.blog1,
        title: 'the best cleaning service in the world',
        description: "While we can customize your cleaning plan to suit your needs, most clients schedule regular cleaning services:",
        published: 'January 10, 2024'
    },
    {
        image: uiImages.blog2,
        title: 'how to clean your house in 5 minutes',
        description: "While we can customize your cleaning plan to suit your needs, most clients schedule regular cleaning services:",
        published: 'February 15, 2024'
    },
]

export default function BlogPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <div className="pt-32 pb-20 px-4 xl:px-0">
                <div className="max-w-292.5 w-full mx-auto">
                    <SectionHeading 
                        title="Our Latest Blog Posts" 
                        subtitle="Blog" 
                        description="Stay updated with the latest cleaning tips and company news."
                    />
                    <div className="mt-16">
                        <BlogSlider slides={slides} />
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
