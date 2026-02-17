'use client'

import { logo } from "@/constants/images";
import Image from "next/image";
import Link from "next/link";
import DesktopNav from "./DesktopNav";
import { Menu } from "lucide-react";
import MobileNav from "./MobileNav";
import { useState } from "react";


const Navbar = () => {

    const [isOpen, setOpen] = useState<boolean>(false);

    const navLinks = [
        { label: 'home', link: '/#home' },
        { label: 'about us', link: '/#about' },
        { label: 'service', link: '/#service' },
        { label: 'blog', link: '/#blog' },
        { label: 'contact', link: '/#contact' },
    ];


    return (
        <div className='w-full h-24.5 flex items-center justify-center bg-white px-4 sticky top-0 left-0 z-50'>
            <div className="max-w-292.5 w-full mx-auto">
                <div className="flex items-center justify-between">
                    {/* LOGO WRAPPER */}
                    <div className="w-51 h-12 5">
                        <Link href={'/'}><Image src={logo} width={204} height={50} alt='Logo' /></Link>
                    </div>

                    {/* NAV  */}
                    <DesktopNav navLinks={navLinks} />

                    {/* NAVBAR RIGHT WRAPPER  */}
                    <div className="flex items-center">
                        <Link href="/quote">
                            <button className="hidden lg:block py-3 px-8 bg-gradient-to-r from-[#36b864] to-[#2da356] transition-all duration-300 hover:shadow-[0_8px_20px_rgba(54,184,100,0.3)] hover:-translate-y-0.5 rounded-xl text-lg text-white font-bold capitalize cursor-pointer">get a quote</button>
                        </Link>


                        <button onClick={() => setOpen(!isOpen)} className="lg:hidden flex items-center justify-center z-50"><Menu color="black" size={'2rem'} /></button>
                    </div>

                </div>
            </div>


            {/* MOBILE NAV  */}
            <div className={`lg:hidden fixed top-0 left-0 w-full h-dvh py-10 px-4 md:px-10 bg-white transform transition-all duration-500 z-40 ${isOpen ? 'translate-y-0': '-translate-y-full'}`}>
                <div className="flex flex-col h-full">
                    <div className="flex justify-end mb-10">
                        <button onClick={() => setOpen(false)} className="text-black font-bold text-2xl">✕</button>
                    </div>
                    <MobileNav navLinks={navLinks} />
                    <div className="mt-10">
                        <Link href="/quote" onClick={() => setOpen(false)}>
                            <button className="w-full py-4 bg-gradient-to-r from-[#36b864] to-[#2da356] transition-all duration-300 rounded-xl text-white text-lg font-bold capitalize shadow-lg">get a quote</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
