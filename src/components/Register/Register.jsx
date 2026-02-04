import React, { useState } from 'react'
import register from '../../assets/images/register.png'
import Button from '../Common/Button'
import { FcGoogle } from "react-icons/fc";
import { Link } from 'react-router';
import Swal from 'sweetalert2'
import { getAuth, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

const Register = () => {
    const [formdata, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    })

    const [errors, setErrors] = useState({})
    const validate = () => {
        let newErrors = {}

        if (!formdata.name) {
            newErrors.name = 'Please Enter Your Name'
        }
        if (!formdata.email) {
            newErrors.email = 'Please Enter Your email'
        }
        if (!formdata.password) {
            newErrors.password = 'Please Enter Your password'
        }
        setErrors(newErrors);


        return Object.keys(newErrors).length == 0

    }

    const auth = getAuth();


    const handleSubmit = (e) => {
        e.preventDefault()
        if (validate()) {
            createUserWithEmailAndPassword(auth, formdata.email, formdata.password)
                .then((userCredential) => {
                    const user = userCredential.user;
                    updateProfile(auth.currentUser, {
                        displayName: formdata.name
                    })
                })
                .catch((error) => {
                    console.log(error)
                });


            Swal.fire({
                position: "top-end",
                icon: "success",
                title: "Registration Success",
                showConfirmButton: false,
                timer: 1500
            });

            setFormData({
                name: '',
                email: '',
                password: '',
            })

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
                                <h1 className='font-inter font-medium text-[36px] leading-[30px] text-black pb-6'>Create an account</h1>
                                <p className='font-popins font-normal text-[16px] leading-6 text-black pb-12'>Enter your details below</p>
                                <form onSubmit={handleSubmit}>
                                    <div className='pb-10'>
                                        <input value={formdata.name} onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))} type="text" className='border-b border-[#808080] outline-0 w-full pb-2 font-popins font-normal text-[16px] leading-6 text-[rgba(0,0,0,0.4)]' placeholder='Name' />
                                        {errors.name && <strong className='text-red-500'>{errors.name}</strong>}
                                    </div>
                                    <div className='pb-10'>
                                        <input value={formdata.email} onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))} type="email" className='border-b border-[#808080] outline-0 w-full pb-2 font-popins font-normal text-[16px] leading-6 text-[rgba(0,0,0,0.4)]' placeholder='Email' />
                                        {errors.email && <strong className='text-red-500'>{errors.email}</strong>}
                                    </div>
                                    <div className='pb-10'>
                                        <input value={formdata.password} onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))} type="password" className={`border-b border-[#808080] outline-0 w-full pb-2 font-popins font-normal text-[16px] leading-6 text-[rgba(0,0,0,0.4)] ${errors.password ? 'text-red-600' : ''}`} placeholder={`${errors.password ? errors.password : 'Password'}`} />
                                        {errors.password && <strong className='text-red-500'>{errors.password}</strong>}
                                    </div>
                                    <div className='flex flex-col gap-4'>
                                        <Button Text="Create Account" className="w-full"></Button>
                                        <Button icon={<FcGoogle className='text-[24px]' />} Text="Sign up with Google" className="w-full border bg-transparent border-[#808080] text-black flex justify-center items-center gap-4"></Button>
                                    </div>
                                    <p className='text-center font-popins font-normal text-[16px] leading-6 text-[rgba(0,0,0,0.7)] pt-8'>Already have account? <Link to="/login" className='font-medium border-b border-[rgba(0,0,0,0.7)] ml-4'>Log in</Link></p>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Register