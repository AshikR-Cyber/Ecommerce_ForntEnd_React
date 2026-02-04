import React, { useState } from 'react'
import register from '../../assets/images/register.png'
import Button from '../Common/Button'
import { FcGoogle } from "react-icons/fc";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from 'react-router';
import { useDispatch } from 'react-redux';
import { authinfo } from '../../redux/slice/authSlice';

const Login = () => {
    const auth = getAuth();
    const navigate = useNavigate()
    const [formdata, setFormData] = useState({
        email: '',
        password: '',
    })

    const [errors, setErrors] = useState({})

    const validate = () => {
        let newErrors = {}
        if (!formdata.email) {
            newErrors.email = 'Please Enter Your Email'
        }
        if (!formdata.password) {
            newErrors.password = 'Please Enter Your password'
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0

    }

    const dispatch = useDispatch()
    const [errmsg, setErrMsg] = useState(null)
    const handleSubmit = (e) => {
        e.preventDefault()
        if (validate()) {
            signInWithEmailAndPassword(auth, formdata.email, formdata.password)
                .then((userCredential) => {
                    const user = userCredential.user;
                    dispatch(authinfo({
                        uid: user.uid,
                        displayName: user.displayName,
                        email: user.email,
                    }))
                    navigate('/')

                })
                .catch((error) => {
                    setErrMsg(error.message);
                });
        }
    }



    return (
        <>
            <section className='pt-10 md:pt-15 pb-[100px] md:pb-[140px]'>
                <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-0">
                    <div className='w-full lg:w-[50%] mb-10 lg:mb-0'>
                        <img src={register} alt="" className='w-full object-cover' />
                    </div>
                    <div className="w-full lg:w-[50%]">
                        <div className="container flex justify-center lg:justify-end">
                            <div className="w-full max-w-md lg:mr-20">
                                <h1 className='font-inter font-medium text-[36px] leading-[30px] text-black pb-6'>Log in to Exclusive</h1>
                                <p className='font-popins font-normal text-[16px] leading-6 text-black pb-5'>Enter your details below</p>
                                {errmsg && <div className='text-white py-2 px-3 mb-5 bg-red-400'>Invalid email or password</div>}
                                <form onSubmit={handleSubmit}>
                                    <div className='pb-10'>
                                        <input onChange={(e) => setFormData(prev => ({ ...formdata, email: e.target.value }))} type="email" className='border-b border-[#808080] outline-0 w-full pb-2 font-popins font-normal text-[16px] leading-6 text-[rgba(0,0,0,0.4)]' placeholder='Email or Phone Number' />
                                        {errors.email && <strong className='text-red-500'>{errors.email}</strong>}
                                    </div>
                                    <div className='pb-10'>
                                        <input onChange={(e) => setFormData(prev => ({ ...formdata, password: e.target.value }))} type="password" className='border-b border-[#808080] outline-0 w-full pb-2 font-popins font-normal text-[16px] leading-6 text-[rgba(0,0,0,0.4)]' placeholder='Password' />
                                        {errors.password && <strong className='text-red-500'>{errors.password}</strong>}
                                    </div>
                                    <div className='flex justify-between items-center'>
                                        <Button Text="Login" className="py-4 px-12"></Button>
                                        <a href="" className='font-popins font-normal text-[16px] leading-6 text-[#DB4444]'>Forget Password?</a>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Login