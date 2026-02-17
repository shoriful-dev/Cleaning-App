'use client'
import Link from "next/link";
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Pagination, Autoplay } from 'swiper/modules';
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface SlideItem {
    image: string,
    title: string,
    description: string,
    published: string,
}

interface Props {
    slides: SlideItem[],
}

const BlogSlider: React.FC<Props> = ({ slides }) => {
    return (
        <div>
            <Swiper

                slidesPerView={1}
                spaceBetween={24}

                loop
                speed={800}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true
                }}

                modules={[Pagination, Autoplay]}

                breakpoints={{
                    1024: { slidesPerView: 3 },
                    768: { slidesPerView: 2 },
                    540: { slidesPerView: 1 },
                }}
                className='swiper blog-slider'
            >
                {
                    slides?.map((item, index) => (
                        <SwiperSlide key={index} className="h-full">
                            <div className='shadow-md w-full h-full rounded-[20px] group cursor-pointer transition-all duration-300 hover:shadow-xl bg-white flex flex-col'>
                                <div className="w-full h-75 overflow-hidden rounded-t-[20px] flex-shrink-0">
                                    <Image src={item?.image} className='w-full h-full object-bottom object-cover transition-transform duration-700 group-hover:scale-110' width={370} height={300} alt={item?.title} />
                                </div>
                                <div className='py-6 px-5 flex flex-col items-center text-center flex-grow'>
                                    <h5 className="text-sm text-[#666666] font-normal uppercase mb-3">{item?.published}</h5>
                                    <h1 className='text-xl text-[#111d15] font-semibold capitalize mb-4'>{item?.title}</h1>
                                    <p className='text-base text-[#666666] font-light leading-[150%] mb-4'>{
                                        item?.description.slice(0, 70)
                                    }

                                    {
                                        item?.description.length > 70 && '...'
                                    }

                                    </p>

                                    <Link href="/blog" className="mt-auto w-full">
                                        <button className="w-full group/btn relative overflow-hidden text-base cursor-pointer font-semibold capitalize transition-all duration-300 bg-gradient-to-r from-[#36b864] to-[#2da356] py-4 rounded-xl text-white shadow-[0_4px_14px_0_rgb(54,184,100,0.39)] hover:shadow-[0_6px_20px_rgba(54,184,100,0.23)] hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-2">
                                            <span>read more</span>
                                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </SwiperSlide>

                    ))
                }
            </Swiper>
        </div>
    );
};

export default BlogSlider;
