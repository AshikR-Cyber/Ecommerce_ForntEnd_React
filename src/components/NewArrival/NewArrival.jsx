import React from 'react'
import ps5 from '../../assets/images/ps5.png'
import hat from '../../assets/images/hat.png'
import speaker3 from '../../assets/images/3spekar.png'
import gucci from '../../assets/images/gucci.png'

const NewArrival = () => {
    return (
        <>
            <section className='pt-[93px] pb-[140px]'>
                <div className="container">
                    <div className='pb-15'>
                        <h4 className='font-inter font-semibold text-[16px] leading-5 text-[#DB4444] pl-[34px] relative after:w-5 after:h-10 after:absolute after:content-[""] after:-top-2.5 after:left-0 after:bg-red-500 after:rounded-sm'>Featured</h4>
                        <h2 className='pt-[34px] font-inter font-semibold text-[36px] leading-12 text-black'>New Arrival</h2>
                    </div>
                    <div className="flex flex-col lg:flex-row gap-[30px]">
                        <div className="w-full lg:w-1/2 bg-black relative rounded-sm">
                            <img src={ps5} alt="" className='mx-auto pt-[90px]' />
                            <div className='absolute bottom-8 left-8 max-w-[242px]'>
                                <h3 className='font-inter text-[24px] leading-6 text-[#FAFAFA] font-semibold pb-4'>PlayStation 5</h3>
                                <p className='font-popins font-normal text-[14px] leading-[21px] text-[#FAFAFA] pb-4'>Black and White version of the PS5 coming out on sale.</p>
                                <a href="" className='font-popins font-medium text-[16px] leading-6 text-white border-b border-[#828282]'>Shop Now</a>
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2">
                            <div className='bg-[#0D0D0D] rounded-sm relative mb-8'>
                                <img src={hat} alt="" className='ms-auto' />
                                <div className='absolute bottom-8 left-8 max-w-[242px]'>
                                    <h3 className='font-inter text-[24px] leading-6 text-[#FAFAFA] font-semibold pb-4'>Women’s Collections</h3>
                                    <p className='font-popins font-normal text-[14px] leading-[21px] text-[#FAFAFA] pb-4'>Featured woman collections that give you another vibe.</p>
                                    <a href="" className='font-popins font-medium text-[16px] leading-6 text-white border-b border-[#828282]'>Shop Now</a>
                                </div>
                            </div>
                            <div className='flex flex-col sm:flex-row gap-[30px]'>
                                <div className="bg-black relative w-1/2 rounded-sm">
                                    <img src={speaker3} alt="" className='mx-auto py-[31px] relative z-10' />
                                    <div className='absolute bottom-8 z-10 left-8 max-w-[242px]'>
                                        <h3 className='font-inter text-[24px] leading-6 text-[#FAFAFA] font-semibold pb-2'>Speakers</h3>
                                        <p className='font-popins font-normal text-[14px] leading-[21px] text-[#FAFAFA] pb-2'>Amazon wireless speakers</p>
                                        <a href="" className='font-popins font-medium text-[16px] leading-6 text-white border-b border-[#828282]'>Shop Now</a>
                                    </div>
                                    <div className='w-[196px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[196px] rounded-full blur-[150px] bg-[rgba(217,217,217,0.9)]'></div>
                                </div>
                                <div className="bg-black relative w-1/2 rounded-sm">
                                    <img src={gucci} alt="" className='mx-auto py-[31px] relative z-10' />
                                    <div className='absolute bottom-8 z-10 left-8 max-w-[242px]'>
                                        <h3 className='font-inter text-[24px] leading-6 text-[#FAFAFA] font-semibold pb-2'>Perfume</h3>
                                        <p className='font-popins font-normal text-[14px] leading-[21px] text-[#FAFAFA] pb-2'>GUCCI INTENSE OUD EDP</p>
                                        <a href="" className='font-popins font-medium text-[16px] leading-6 text-white border-b border-[#828282]'>Shop Now</a>
                                    </div>
                                    <div className='w-[196px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[196px] rounded-full blur-[100px] bg-[rgba(217,217,217,0.9)]'></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default NewArrival