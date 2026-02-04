import React, { useEffect, useState } from 'react'
import { CiMobile4 } from "react-icons/ci";
import { HiOutlineComputerDesktop } from "react-icons/hi2";
import { TbDeviceWatchStats } from "react-icons/tb";
import { CiCamera } from "react-icons/ci";
import { PiHeadphonesThin } from "react-icons/pi";
import { LuGamepad } from "react-icons/lu";
import axios from 'axios';
import { Link } from 'react-router';


const Category = () => {
    const [categories, setCategories] = useState([])

    useEffect(() => {
        axios.get('https://dummyjson.com/products/categories')
            .then(result => setCategories(result.data))
    })
    return (
        <>
            <section className='pb-[130px]'>
                <div className="container">
                    <div className='border-t border-[rgba(0,0,0,0.3)] pt-20'>
                        <h4 className='font-inter font-semibold text-[16px] leading-5 text-[#DB4444] pl-[34px] relative after:w-5 after:h-10 after:absolute after:content-[""] after:-top-2.5 after:left-0 after:bg-red-500 after:rounded-sm'>Categories</h4>
                        <h2 className='font-inter font-semibold text-[36px] leading-12 text-black pt-5'>Browse By Category</h2>
                    </div>
                    <div className='pt-15 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-[30px]'>
                        {
                            categories.slice(0, 6).map(category => (
                                <Link to={`products/category/${category.slug}`}>
                                    <div className='border-[rgba(0,0,0,0.3)] group hover:bg-[#DB4444] border rounded-sm py-[25px] text-center'>
                                        <CiMobile4 className='mx-auto group-hover:text-white text-[48px]' />
                                        <h3 className='pt-4 font-popins text-[16px] group-hover:text-white leading-6 font-normal text-black'>{category.name}</h3>
                                    </div>
                                </Link>
                            ))
                        }
                    </div>
                </div>
            </section>
        </>
    )
}

export default Category