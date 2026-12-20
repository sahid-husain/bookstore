
import React from 'react'
import { Link } from 'react-router-dom'

const Login = () => {

  const handleSubmit = (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)

    const email = formData.get("email")
    const password = formData.get("password")

    const payload = {
        email,
        password
    }

    console.log(payload)
  }

  return (
    <div className='bg-gray-100 flex flex-col items-center justify-center min-h-screen'>

      <div className='bg-white rounded-lg p-6 md:w-[450px] w-[400px]'>

        <h1 className='text-xl font-semibold'>Login</h1>

        <form className='space-y-4' onSubmit={handleSubmit}>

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
              required
              minLength={6}
              className='border border-gray-300 p-2 rounded'
            />

          </div>

          <button
            type='submit'
            className='bg-pink-500 text-white px-6 py-2 rounded-lg'
          >
            Login
          </button>

          <div className='flex gap-2'>
            <p>Don't have an account?</p>

            <Link to="/signup">
              <p className='text-green-500 cursor-pointer'>
                Sign up
              </p>
            </Link>
          </div>

        </form>

      </div>

    </div>
  )
}

export default Login
