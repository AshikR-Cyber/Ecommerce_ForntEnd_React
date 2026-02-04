import React, { useEffect, useState } from 'react'
import { IoChevronDownSharp } from "react-icons/io5";
import logo from '../../assets/images/logo.png'
import { FiSearch } from "react-icons/fi";
import { FaRegHeart } from "react-icons/fa6";
import { IoCartOutline } from "react-icons/io5";
import { RiUser3Line } from "react-icons/ri";
import { Link, useLocation, useNavigate } from 'react-router';
import { LuShoppingBag } from "react-icons/lu";
import { IoIosStarOutline } from "react-icons/io";
import { IoCloseCircleOutline } from "react-icons/io5";
import { TbLogout2 } from "react-icons/tb";
import { useDispatch, useSelector } from 'react-redux';
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { authinfo, logout } from '../../redux/slice/authSlice';
import { RxHamburgerMenu } from "react-icons/rx";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
    const auth = getAuth();
    const dispatch = useDispatch()
    const location = useLocation();
    const currentLink = window.location.pathname
    const navigate = useNavigate()

    const [show, setShow] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    const [searchkeyword, setSearchKeyword] = useState()

    const cartItems = useSelector(state => state.cart.items)

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, (user) => {
            if (user) {
                dispatch(authinfo({
                    uid: user.uid,
                    displayName: user.displayName,
                    email: user.email,
                }))
            }
        });
        return () => unsub()
    }, [])

    const handleLogout = async () => {
        try {
            await signOut(auth)
            dispatch(logout())
            navigate('/login')
        }
        catch (error) {
            console.log(error);
        }
    }


    return (
        <>
            <nav className='border-b border-[rgba(0,0,0,0.25)]'>
                <div className='bg-black py-3 '>
                    <div className="container">
                        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-[179px] justify-center sm:justify-end">
                            <div className='flex justify-end text-center sm:text-left'>
                                <p className='font-popins text-[12px] sm:text-[14px] leading-[18px] sm:leading-[21px] font-normal text-[#FAFAFA]'>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! <a href="" className='font-semibold leading-6 underline pl-2'>ShopNow</a></p>
                            </div>
                            <div className='flex justify-end hidden sm:block'>
                                <div className="relative w-18">
                                    <select className='outline-0 appearance-none w-full font-popins text-[14px] leading-[21px] font-normal text-[#FAFAFA] bg-transparent'>
                                        <option value="" className='text-black'>English</option>
                                        <option value="" className='text-black'>Bangla</option>
                                    </select>
                                    <span className='text-white absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-[18px]'>
                                        <IoChevronDownSharp />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='pt-6 sm:pt-10 pb-4'>
                    <div className="container">
                        <div className="flex flex-col lg:flex-row gap-6 lg:gap-[130px] items-center relative">
                            <div className="w-full lg:w-[65%] flex justify-between items-center lg:justify-start lg:gap-43">
                                <div>
                                    <a href=""><img src={logo} alt="" /></a>
                                </div>
                                <div className='lg:hidden text-2xl cursor-pointer' onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                                    {mobileMenuOpen ? <RxCross2 /> : <RxHamburgerMenu />}
                                </div>
                                <div className={`absolute top-full left-0 w-full bg-white z-50 shadow-md transition-all duration-300 ease-in-out ${mobileMenuOpen ? 'max-h-[500px] opacity-100 py-4' : 'max-h-0 opacity-0 overflow-hidden'} lg:static lg:w-auto lg:bg-transparent lg:shadow-none lg:max-h-full lg:opacity-100 lg:py-0`}>
                                    <ul className='flex flex-col lg:flex-row gap-4 lg:gap-12 menu items-center'>
                                        <li><Link to="/">Home</Link></li>
                                        <li><Link to="/shop">Shop</Link></li>
                                        <li><a href="">About</a></li>
                                        <li><Link to="/register">Sign Up</Link></li>
                                    </ul>
                                </div>
                            </div>
                            <div className={`w-full lg:w-[35%] flex flex-col-reverse sm:flex-row gap-4 sm:gap-6 items-center ${currentLink == '/register' ? 'justify-center lg:justify-end' : ''}`}>
                                <div className='w-full sm:w-[243px] relative'>
                                    <input onChange={(e) => setSearchKeyword(e.target.value)} className='w-full font-popins font-normal text-[12px] text-black leading-[18px] py-2.5 pl-4 pr-3 outline-0 rounded-sm bg-[#F5F5F5]' type="text" placeholder='What are you looking for?' />

                                    <Link to={`/searched/products/${searchkeyword}`}>
                                        <FiSearch className='absolute top-1/2 -translate-y-1/2 right-3 text-[20px]' />
                                    </Link>

                                </div>
                                {
                                    currentLink != '/register' ?
                                        <div className='flex gap-4 items-center justify-center sm:justify-start w-full sm:w-auto'>
                                            <div>
                                                <Link to="/wishlist">
                                                    <FaRegHeart className='text-[20px]' />
                                                </Link>
                                            </div>
                                            <div className='relative'>
                                                <Link to="/cart"><IoCartOutline className='text-[24px] ' />
                                                    <i className='w-4 h-4 bg-[#DB4444] rounded-full flex justify-center items-center text-[#FAFAFA] text-[12px] font-popins font-normal not-italic absolute top-[-7px] right-[-5px]'>{cartItems.length}</i></Link>
                                            </div>
                                            <div onClick={() => setShow(!show)} className='cursor-pointer w-8 h-8 bg-[#DB4444] text-white rounded-full flex justify-center items-center'>
                                                <RiUser3Line className='text-[20px]' />
                                            </div>
                                        </div>
                                        :
                                        ''
                                }

                            </div>
                            {
                                show &&
                                <div className='abc z-10 absolute top-[150px] lg:top-10 rounded-sm right-0 left-0 lg:left-auto mx-auto lg:mx-0 w-[90%] sm:w-[250px] ps-5 pt-[18px] pr-4 pb-2.5 flex gap-3 flex-col'>
                                    <Link onClick={() => setShow(false)} to="/profile" className='flex gap-4 items-center font-popins font-normal text-[14px] leading-[21px] text-[#FAFAFA]'>
                                        <RiUser3Line className='text-[24px]' />
                                        <span>Manage My Account</span>
                                    </Link>
                                    <a href="" className='flex gap-4 items-center font-popins font-normal text-[14px] leading-[21px] text-[#FAFAFA]'>
                                        <LuShoppingBag className='text-[24px]' />
                                        <span>My Order</span>
                                    </a>
                                    <a href="" className='flex gap-4 items-center font-popins font-normal text-[14px] leading-[21px] text-[#FAFAFA]'>
                                        <IoCloseCircleOutline className='text-[24px]' />
                                        <span>My Cancellations</span>
                                    </a>
                                    <a href="" className='flex gap-4 items-center font-popins font-normal text-[14px] leading-[21px] text-[#FAFAFA]'>
                                        <IoIosStarOutline className='text-[24px]' />
                                        <span>My Reviews</span>
                                    </a>
                                    <a onClick={handleLogout} className='flex gap-4 items-center font-popins font-normal text-[14px] leading-[21px] text-[#FAFAFA]'>
                                        <TbLogout2 className='text-[24px]' />
                                        <span>Logout</span>
                                    </a>
                                </div>
                            }

                        </div>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar