import { ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";

const Banner = () => {
    return (
        <div id="home" className="w-full min-h-146.25 h-full flex items-center px-4 xl:px-0 justify-center bg-(image:--bg-banner) bg-cover bg-center bg-no-repeat lg:py-26 ">
            <div className="max-w-292.5 w-full mx-auto">
                <div className="w-full flex flex-col max-w-157.5">
                    <h5 className="text-xl text-[#111d15] font-normal leading-[120%] mb-3">Quality cleaning at a fair price</h5>
                    <h3 className="text-3xl md:text-[52px] text-[#111d15] font-bold capitalize mb-6 leading-[114%]">Specialized, efficient, and thorough cleaning services</h3>
                    <p className="text-lg text-[#666666] font-normal leading-7.5 mb-10 max-w-135.75 w-full">We provide performing cleaning tasks using the least amount of time, energy, and money</p>

                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <Link href="/quote">
                            <button className="group/btn py-4 px-8 bg-gradient-to-r from-[#36b864] to-[#2da356] hover:shadow-[0_8px_25px_rgba(54,184,100,0.4)] transition-all duration-300 hover:-translate-y-1 rounded-xl text-white text-base font-bold capitalize cursor-pointer flex items-center gap-2">
                                <span>get started now</span>
                                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                            </button>
                        </Link>
                        <Link href="/service">
                            <button className="group/btn py-4 px-8 rounded-xl border-2 border-[#111d15]/20 hover:border-[#36b864] hover:text-[#36b864] transition-all duration-300 hover:shadow-lg hover:-translate-y-1 text-base text-[#111d15] font-bold capitalize cursor-pointer flex items-center gap-2">
                                <span>view all services</span>
                                <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;
