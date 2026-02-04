import React from 'react'
import best from '../../assets/images/best.png'
import best1 from '../../assets/images/best1.png'
import best2 from '../../assets/images/best2.png'
import best3 from '../../assets/images/best3.png'
import { FaStar } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";

const BestSelling = () => {
    const Bestselling = [
        { id: 1, name: 'The north coat', dprice: 260, price: 360, image: best, rating: 5 },
        { id: 1, name: 'Gucci duffle bag', dprice: 960, price: 1160, image: best1, rating: 15 },
        { id: 1, name: 'RGB liquid CPU Cooler', dprice: 160, price: 170, image: best2, rating: 3 },
        { id: 1, name: 'Small BookSelf', dprice: 360, price: 360, image: best3, rating: 2 },
    ]
    return (
        <>
            <section>
                <div className="container">
                    <div className='pb-10 border-t border-[rgba(0,0,0,0.3)] pt-[70px]'>
                        <h4 className='font-inter font-semibold text-[16px] leading-5 text-[#DB4444] pl-[34px] relative after:w-5 after:h-10 after:absolute after:content-[""] after:-top-2.5 after:left-0 after:bg-red-500 after:rounded-sm'>This Month</h4>
                        <h2 className='font-inter font-semibold text-[36px] leading-12 text-black flex justify-between pt-5'>
                            <span>Best Selling Products</span>
                            <a href="" className='px-12 py-4 bg-[#DB4444] text-[#fafafa] text-[16px] leading-6 font-popins font-medium rounded-sm'>View All</a>
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pb-[118px] gap-[30px]">
                        {
                            Bestselling.map(best => (
                                <div>
                                    <div className='bg-[#F5F5F5] py-[35px] rounded-sm mb-4 relative'>
                                        <img className='mx-auto' src={best.image} alt="" />
                                        <div className='absolute top-3 right-3'>
                                            <div className='w-[34px] h-[34px] bg-white rounded-full flex justify-center items-center mb-2'>
                                                <FaRegHeart />
                                            </div>
                                            <div className='w-[34px] h-[34px] bg-white rounded-full flex justify-center items-center'>
                                                <IoEyeOutline />
                                            </div>
                                        </div>
                                    </div>
                                    <h3 className='font-popins font-medium text-black text-[16px] leading-6 pb-2'>{best.name}</h3>

                                    <p className='font-popins font-medium text-black text-[16px] leading-6 flex gap-3'>
                                        <span className='text-[#DB4444]'>${best.dprice}</span> <del className='text-[rgba(0,0,0,0.5)]'>${best.price}</del>
                                    </p>
                                    <div className='flex gap-2 items-center pt-2'>
                                        <div className='flex gap-1'>
                                            <FaStar className='text-[#FFAD33] text-[20px]' />
                                            <FaStar className='text-[#FFAD33] text-[20px]' />
                                            <FaStar className='text-[#FFAD33] text-[20px]' />
                                            <FaStar className='text-[#FFAD33] text-[20px]' />
                                            <FaStar className='text-[#FFAD33] text-[20px]' />
                                        </div>
                                        <div>
                                            <span className='font-popins font-semibold text-[rgba(0,0,0,0.5)] text-[14px] leading-5'>({best.rating})</span>
                                        </div>

                                    </div>

                                </div>
                            ))
                        }

                    </div>
                </div>
            </section>
        </>
    )
}

export default BestSelling