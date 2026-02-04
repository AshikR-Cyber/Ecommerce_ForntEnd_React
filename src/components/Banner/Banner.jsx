import React, { useEffect, useState } from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import banner from '../../assets/images/banner.png'
import apple from '../../assets/images/apple.png'
import Slider from "react-slick";

import { IoArrowForward } from "react-icons/io5";
import axios from 'axios';
import { Link } from 'react-router';

const Banner = () => {
    var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
    };

    const [categories, setCategories] = useState([])

    useEffect(() => {
        axios.get('https://dummyjson.com/products/categories')
            .then(result => setCategories(result.data))
    })





    return (
        <>
            <section className=''>
                <div className="container">
                    <div className="flex flex-col lg:flex-row gap-6 lg:gap-[45px]">
                        <div className="w-full lg:w-[20%] category pt-6 lg:pt-10 flex flex-col gap-4 lg:border-r border-[rgba(0,0,0,0.25)]">
                            {
                                categories.slice(0, 9).map(category => (
                                    <Link key={category.slug} to={`products/category/${category.slug}`}>{category.name}</Link>
                                ))
                            }

                        </div>
                        <div className="w-full lg:w-[80%] pt-6 lg:pt-10 mb-10 lg:mb-0">
                            <Slider {...settings}>
                                <div className="item">
                                    <div className='bg-black flex flex-col sm:flex-row h-[344px] sm:h-auto'>
                                        <div className='w-full sm:w-[40%] pt-10 sm:pt-[58px] pl-6 sm:pl-16'>
                                            <div className='flex items-center gap-6'>
                                                <img src={apple} alt="" />
                                                <p className='font-popins text-[#fafafa] text-[16px] font-normal leading-6'>iPhone 14 Series</p>
                                            </div>
                                            <h2 className='font-inter text-[32px] sm:text-[48px] leading-[40px] sm:leading-[60px] font-semibold text-[#FAFAFA] pt-5 pb-[22px]'>Up to 10% off Voucher</h2>

                                            <p className='flex gap-2 items-center'>
                                                <a className='font-popins text-[#fafafa] text-[16px] font-medium leading-6 border-b border-white pb-1' href="">Shop Now</a>
                                                <IoArrowForward className='text-[#fafafa]' />
                                            </p>
                                        </div>
                                        <div className='w-full sm:w-[60%] flex justify-end pt-4 h-full relative overflow-hidden'>
                                            <img className="absolute bottom-0 right-0 sm:static h-full sm:h-auto object-contain sm:object-cover" src={banner} alt="" />
                                        </div>
                                    </div>
                                </div>
                                <div className="item">
                                    <div className='bg-black flex flex-col sm:flex-row h-[344px] sm:h-auto'>
                                        <div className='w-full sm:w-[40%] pt-10 sm:pt-[58px] pl-6 sm:pl-16'>
                                            <div className='flex items-center gap-6'>
                                                <img src={apple} alt="" />
                                                <p className='font-popins text-[#fafafa] text-[16px] font-normal leading-6'>iPhone 14 Series</p>
                                            </div>
                                            <h2 className='font-inter text-[32px] sm:text-[48px] leading-[40px] sm:leading-[60px] font-semibold text-[#FAFAFA] pt-5 pb-[22px]'>Up to 10% off Voucher</h2>

                                            <p className='flex gap-2 items-center'>
                                                <a className='font-popins text-[#fafafa] text-[16px] font-medium leading-6 border-b border-white pb-1' href="">Shop Now</a>
                                                <IoArrowForward className='text-[#fafafa]' />
                                            </p>
                                        </div>
                                        <div className='w-full sm:w-[60%] flex justify-end pt-4 h-full relative overflow-hidden'>
                                            <img className="absolute bottom-0 right-0 sm:static h-full sm:h-auto object-contain sm:object-cover" src={banner} alt="" />
                                        </div>
                                    </div>
                                </div>
                            </Slider>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Banner