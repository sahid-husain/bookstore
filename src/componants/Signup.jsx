import React from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
    const handelSubmit = async (e)=>{
        try{
            e.preventDefault()

            const formData = new FormData(e.target)

            const fullname = formData.get("fullname")
            const mobile = formData.get("mobile")
            const email = formData.get("email")
            const password = formData.get("password")

            const payload = {
                fullname,
                mobile,
                email,
                password
            }

            console.log(payload)
        }
        catch(err)
        {
            console.log(err.message)
        }
    }
  return (
    <div className='bg-gray-100 flex flex-col items-center justify-center min-h-screen'>
        <div className='bg-white rounded-lg p-6 md:w-[500px] w-[400px]'>
            <h1 className='text-xl font-semibold'>Signup</h1>
            <form className='space-y-4' onSubmit={handelSubmit}>

                <div className='flex flex-col gap-1 mt-6'>
                    <label>Fullname</label>
                    <input 
                        type='text' 
                        placeholder='enter your fullname' 
                        name='fullname'
                        required
                        className='border border-gray-300 p-2 rounded'
                    />
                </div>

                <div className='flex flex-col gap-1 mt-6'>
                    <label>Mobile</label>
                    <input 
                        type='mobile' 
                        placeholder='enter your mobile' 
                        name='mobile'
                        required
                        className='border border-gray-300 p-2 rounded'
                    />
                </div>

                <div className='flex flex-col gap-1 mt-6'>
                    <label>Email Id</label>
                    <input 
                        type='email' 
                        placeholder='enter your email' 
                        name='email'
                        required
                        className='border border-gray-300 p-2 rounded'
                    />
                </div>

                <div className='flex flex-col gap-1'>
                    <label>Password</label>
                    <input 
                        type='password' 
                        placeholder='enter your password' 
                        name='password'
                        minLength={6}
                        required
                        className='border border-gray-300 p-2 rounded'
                    />
                </div>
                <button className='bg-pink-500 text-white px-6 py-2 rounded-lg'>Signup</button>
                <div className='flex gap-2'>
                    <p>Already have an account</p>
                    <Link to="/login">
                    <p className='text-green-500 cursor-pointer'>Login</p>
                    </Link>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Signup