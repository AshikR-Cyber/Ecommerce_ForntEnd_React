import React from 'react'
import new1 from '../../assets/images/new1.png'
import new2 from '../../assets/images/new2.png'
import new3 from '../../assets/images/new3.png'
import new4 from '../../assets/images/new4.png'
import { FaStar } from "react-icons/fa";
import CountdownTimer from '../Countdown/Countdown';
import { FaRegHeart } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";



const FlashSales = () => {
    const FlashSales = [
        { id: 1, name: 'HAVIT HV-G92 Gamepad', dprice: 120, price: 160, discount: 40, image: new1 },
        { id: 2, name: 'AK-900 Wired Keyboard', dprice: 960, price: 1160, discount: 40, image: new2 },
        { id: 3, name: 'IPS LCD Gaming Monitor', dprice: 370, price: 400, discount: 40, image: new3 },
        { id: 4, name: 'S-Series Comfort Chair', dprice: 375, price: 400, discount: 40, image: new4 },
    ]
    return (
        <>
            <section className='pt-[120px]'>
                <div className="container">
                    <div className='pb-10 flex gap-[87px] items-end'>
                        <div>
                            <h4 className='font-inter font-semibold text-[16px] leading-5 text-[#DB4444] pl-[34px] relative after:w-5 after:h-10 after:absolute after:content-[""] after:-top-2.5 after:left-0 after:bg-red-500 after:rounded-sm'>Today’s</h4>
                            <h2 className='pt-[34px] font-inter font-semibold text-[36px] leading-12 text-black'>Flash Sales</h2>
                        </div>
                        <div>
                            <CountdownTimer
                                targetDate="2025-12-31T23:59:59"
                                rendarer={(time) => {
                                    return (
                                        <div className='flex items-center gap-[17px]'>
                                            <div>
                                                <p className='font-popins text-[12px] font-medium leading-[18px] text-black'>Days</p>
                                                <h3 className='font-inter font-bold text-[32px] leading-[30px] text-black pt-1'>{time.days}</h3>
                                            </div>
                                            <div className='pt-2'><span className='text-[#E07575] text-[30px]'>:</span></div>
                                            <div>
                                                <p className='font-popins text-[12px] font-medium leading-[18px] text-black'>Hours</p>
                                                <h3 className='font-inter font-bold text-[32px] leading-[30px] text-black pt-1'>{time.hours}</h3>
                                            </div>
                                            <div className='pt-2'><span className='text-[#E07575] text-[30px]'>:</span></div>
                                            <div>
                                                <p className='font-popins text-[12px] font-medium leading-[18px] text-black'>Minutes</p>
                                                <h3 className='font-inter font-bold text-[32px] leading-[30px] text-black pt-1'>{time.minutes}</h3>
                                            </div>
                                            <div className='pt-2'><span className='text-[#E07575] text-[30px]'>:</span></div>
                                            <div>
                                                <p className='font-popins text-[12px] font-medium leading-[18px] text-black'>Seconds</p>
                                                <h3 className='font-inter font-bold text-[32px] leading-[30px] text-black pt-1'>{time.seconds}</h3>
                                            </div>

                                        </div>
                                    )
                                }}
                            >

                            </CountdownTimer>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pb-[118px] gap-[30px]">
                        {
                            FlashSales.map(flash => (
                                <div>
                                    <div className='bg-[#F5F5F5] py-[35px] rounded-sm mb-4 relative group overflow-hidden'>
                                        <img className='mx-auto' src={flash.image} alt="" />
                                        <div className='px-4 bg-[#DB4444] rounded-sm text-center py-1 pb-2 absolute top-3 left-3'>
                                            <span className='font-popins text-[#FAFAFA] text-[12px] font-normal leading-[18px]'>-{flash.discount}%</span>
                                        </div>
                                        <a href="" className='bg-black absolute left-0 -bottom-10 w-full py-2 font-popins font-medium text-[16px] leading-6 text-white text-center rounded-b-sm group-hover:bottom-0 duration-300'>Add To Cart</a>
                                        <div className='absolute top-3 right-3'>
                                            <div className='w-[34px] h-[34px] bg-white rounded-full flex justify-center items-center mb-2'>
                                                <FaRegHeart />
                                            </div>
                                            <div className='w-[34px] h-[34px] bg-white rounded-full flex justify-center items-center'>
                                                <IoEyeOutline />
                                            </div>
                                        </div>
                                    </div>
                                    <h3 className='font-popins font-medium text-black text-[16px] leading-6 pb-2'>
                                        {flash.name}
                                    </h3>

                                    <p className='font-popins font-medium text-black text-[16px] leading-6 flex gap-3'>
                                        <span className='text-[#DB4444]'>${flash.dprice}</span> <del className='text-[rgba(0,0,0,0.5)]'>${flash.price}</del>
                                    </p>
                                    <div className='flex gap-2 items-center'>
                                        <div className='flex gap-1'>
                                            <FaStar className='text-[#FFAD33] text-[20px]' />
                                            <FaStar className='text-[#FFAD33] text-[20px]' />
                                            <FaStar className='text-[#FFAD33] text-[20px]' />
                                            <FaStar className='text-[#FFAD33] text-[20px]' />
                                            <FaStar className='text-[#FFAD33] text-[20px]' />
                                        </div>
                                        <div className='pt-2'>
                                            <span className='font-popins font-semibold text-[rgba(0,0,0,0.5)] text-[14px] leading-5'>(88)</span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }

                    </div>
                    <div className='pb-[118px] text-center'>
                        <a href="" className='px-12 py-4 bg-[#DB4444] text-[#fafafa] text-[16px] leading-6 font-popins font-medium rounded-sm'>View All Products</a>
                    </div>
                </div>
            </section>
        </>
    )
}

export default FlashSales