import React, { useEffect, useState } from 'react'
import { FaStar } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import { Link } from 'react-router';
import axios from 'axios';

const Explore = () => {

    const [visibleCount, setVisibleCount] = useState(4)
    const [products, setProducts] = useState([])
    useEffect(() => {
        axios.get('https://dummyjson.com/products')
            .then(res => setProducts(res.data.products))
    }, [])



    return (
        <>
            <section className='pt-8'>
                <div className="container">
                    <div className='pb-[60px]'>
                        <h4 className='font-inter font-semibold text-[16px] leading-5 text-[#DB4444] pl-[34px] relative after:w-5 after:h-10 after:absolute after:content-[""] after:-top-2.5 after:left-0 after:bg-red-500 after:rounded-sm'>Our Products</h4>
                        <h2 className='pt-[34px] font-inter font-semibold text-[36px] leading-12 text-black'>Explore Our Products</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pb-[76px] gap-x-[30px] gap-y-[60px]">
                        {
                            products.slice(0, visibleCount).map((product, index) => (
                                <div key={index}>
                                    <div className='bg-[#F5F5F5] py-[35px] group rounded-sm mb-4 relative overflow-hidden'>
                                        <Link to="/product/details">
                                            <img className='mx-auto' src={product.thumbnail} alt="" />
                                        </Link>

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
                                    <h3 className='font-popins font-medium text-black text-[16px] leading-6 pb-2'><Link to="/product/details">{product.title}</Link></h3>
                                    <div className='flex gap-2 items-center'>
                                        <div>
                                            <p className='font-popins font-medium text-[#DB4444] text-[16px] leading-6 flex gap-3'>
                                                ${product.price}
                                            </p>
                                        </div>
                                        <div className='flex gap-1 items-center'>
                                            <FaStar className='text-[#FFAD33] text-[20px]' />
                                            <FaStar className='text-[#FFAD33] text-[20px]' />
                                            <FaStar className='text-[#FFAD33] text-[20px]' />
                                            <FaStar className='text-[rgba(0,0,0,0.25)] text-[20px]' />
                                            <FaStar className='text-[rgba(0,0,0,0.25)] text-[20px]' />
                                        </div>
                                        <div className=''>
                                            <span className='font-popins font-semibold text-[rgba(0,0,0,0.5)] text-[14px] leading-5'>(35)</span>
                                        </div>

                                    </div>

                                </div>
                            ))
                        }


                    </div>
                    {
                        visibleCount < products.length &&
                        <div className='pb-[91px] text-center'>
                            <a onClick={() => setVisibleCount(visibleCount + 4)} className='px-12 py-4 bg-[#DB4444] text-[#fafafa] text-[16px] leading-6 font-popins font-medium rounded-sm'>View All Products</a>
                        </div>
                    }

                </div>
            </section>
        </>
    )
}

export default Explore