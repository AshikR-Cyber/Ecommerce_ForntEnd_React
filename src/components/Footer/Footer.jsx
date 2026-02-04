import React from 'react'
import footerlogo from '../../assets/images/footerlogo.png'
import qr from '../../assets/images/qr.png'
import appstore from '../../assets/images/appstore.png'
import playstore from '../../assets/images/playstore.png'
import { RiFacebookLine } from "react-icons/ri";
import { RiTwitterLine } from "react-icons/ri";
import { RiLinkedinLine } from "react-icons/ri";
import { AiOutlineInstagram } from "react-icons/ai";

const Footer = () => {
    return (
        <>
            <footer className='bg-[#000000] pt-10 sm:pt-20'>
                <div className="container pb-10 sm:pb-[100px]">
                    <div className="flex flex-col lg:flex-row gap-10 lg:gap-[87px]">
                        <div className='w-full lg:w-[26%] text-center lg:text-left'>
                            <img src={footerlogo} alt="" className="mx-auto lg:mx-0" />
                            <h3 className='font-popins text-[20px] leading-7 font-medium text-[#FAFAFA] py-6'>Subscribe</h3>
                            <p className='font-popins text-[16px] leading-6 font-normal text-[#FAFAFA]'>Get 10% off your first order</p>
                        </div>
                        <div className='w-full lg:w-[17%] text-center lg:text-left'>
                            <h3 className='font-popins text-[20px] leading-7 font-medium text-[#FAFAFA] pb-6'>Support</h3>
                            <div className='flex flex-col gap-4'>
                                <p className='addresses'>111 Bijoy sarani, Dhaka,  DH 1515, Bangladesh.</p>
                                <p className='addresses'>exclusive@gmail.com</p>
                                <p className='addresses'>+88015-88888-9999</p>
                            </div>
                        </div>
                        <div className='w-full lg:w-[17%] text-center lg:text-left'>
                            <h3 className='font-popins text-[20px] leading-7 font-medium text-[#FAFAFA] pb-6'>Account</h3>
                            <div className='flex flex-col gap-4'>
                                <a href='' className='addresses'>My Account</a>
                                <a href='' className='addresses'>Login / Register</a>
                                <a href='' className='addresses'>Cart</a>
                                <a href='' className='addresses'>Wishlist</a>
                            </div>
                        </div>
                        <div className='w-full lg:w-[18%] text-center lg:text-left'>
                            <h3 className='font-popins text-[20px] leading-7 font-medium text-[#FAFAFA] pb-6'>Quick Link</h3>
                            <div className='flex flex-col gap-4'>
                                <a href='' className='addresses'>Privacy Policy</a>
                                <a href='' className='addresses'>Terms Of Use</a>
                                <a href='' className='addresses'>FAQ</a>
                                <a href='' className='addresses'>Contact</a>
                            </div>
                        </div>
                        <div className='w-full lg:w-[20%] text-center lg:text-left'>
                            <h3 className='font-popins text-[20px] leading-7 font-medium text-[#FAFAFA] pb-6'>Download App</h3>
                            <div className='flex justify-center lg:justify-start gap-2.5 pb-6'>
                                <div>
                                    <img src={qr} alt="" />
                                </div>
                                <div className='flex flex-col gap-2.5'>
                                    <a href="">
                                        <img src={appstore} alt="" />
                                    </a>
                                    <a href="">
                                        <img src={playstore} alt="" />
                                    </a>
                                </div>
                            </div>
                            <div className='flex justify-center lg:justify-start gap-6'>
                                <a href="" className='text-[18px] text-white'><RiFacebookLine /></a>
                                <a href="" className='text-[18px] text-white'><RiTwitterLine /></a>
                                <a href="" className='text-[18px] text-white'><AiOutlineInstagram /></a>
                                <a href="" className='text-[18px] text-white'><RiLinkedinLine /></a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer