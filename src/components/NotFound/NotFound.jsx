import React from 'react'

const NotFound = () => {
    return (
        <section className='pt-20 md:pt-[135px] pb-[100px] md:pb-[148px]'>
            <div className="container">
                <div className='pb-[80px] md:pb-[140px]'>
                    <p className='font-popins font-normal text-[14px] leading-[21px] text-black flex gap-4'>
                        <a href="" className='text-[rgba(0,0,0,0.5)]'>Home</a>
                        <span>/</span>
                        <span>404</span>
                    </p>
                </div>
                <div className='text-center'>
                    <h2 className='font-inter font-medium text-[60px] md:text-[110px] leading-[70px] md:leading-[115px] text-black pb-10'>404 Not Found</h2>
                    <p className='font-popins font-normal text-[16px] leading-6 text-black pb-24'>Your visited page not found. You may go home page.</p>
                    <a href="" className='px-12 py-4 bg-[#DB4444] text-[#fafafa] text-[16px] leading-6 font-popins font-medium rounded-sm'>Back to home page</a>
                </div>
            </div>
        </section>
    )
}

export default NotFound