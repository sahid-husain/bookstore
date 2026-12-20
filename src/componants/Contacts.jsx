
import React from 'react'
import { MdEmail, MdPhone, MdPerson, MdMessage, MdSend } from 'react-icons/md'

const Contacts = () => {

  const handelSubmit = async (e) => {
    try {
      e.preventDefault()

      const formData = new FormData(e.target)

      const payload = {
        fullname: formData.get("fullname"),
        email: formData.get("email"),
        mobile: formData.get("mobile"),
        message: formData.get("message")
      }

      console.log(payload)

      e.target.reset()

    }
    catch (err) {
      console.log(err.message)
    }
  }

  return (
    <div className='min-h-screen bg-gray-100 dark:bg-gray-950 flex items-center justify-center px-4 py-28 transition-colors duration-300'>

      <div className='w-full max-w-5xl grid md:grid-cols-2 overflow-hidden rounded-2xl shadow-2xl'>

        {/* Left Section */}
        <div className='bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700 text-white p-8 md:p-12 flex flex-col justify-center'>

          <h1 className='text-3xl md:text-4xl font-bold mb-5'>
            Contact Us
          </h1>

          <p className='text-white/90 leading-relaxed mb-8'>
            Have questions about our books or services?
            We would love to hear from you. Send us a message
            and our team will get back to you.
          </p>

          <div className='space-y-6'>

            <div className='flex items-center gap-4'>
              <div className='bg-white/20 p-3 rounded-full'>
                <MdEmail size={24} />
              </div>
              <div>
                <h3 className='font-semibold'>Email Us</h3>
                <p className='text-sm text-white/80'>
                  support@bookstore.com
                </p>
              </div>
            </div>

            <div className='flex items-center gap-4'>
              <div className='bg-white/20 p-3 rounded-full'>
                <MdPhone size={24} />
              </div>
              <div>
                <h3 className='font-semibold'>Call Us</h3>
                <p className='text-sm text-white/80'>
                  +91 9876543210
                </p>
              </div>
            </div>

          </div>

          <p className='mt-12 text-sm text-white/70'>
            Thank you for choosing BookStore ❤️
          </p>

        </div>

        {/* Right Section */}
        <div className='bg-white dark:bg-gray-800 p-6 md:p-10'>

          <h2 className='text-2xl font-bold text-gray-800 dark:text-white'>
            Send a Message
          </h2>

          <p className='text-gray-500 dark:text-gray-300 mt-2 text-sm'>
            Fill out the form below and contact us.
          </p>

          <form
            className='space-y-5 mt-8'
            onSubmit={handelSubmit}
          >

            {/* Fullname */}
            <div>
              <label className='block mb-2 font-medium text-gray-700 dark:text-gray-200'>
                Fullname
              </label>

              <div className='relative'>
                <MdPerson className='absolute left-3 top-3 text-gray-400' size={20} />

                <input
                  type='text'
                  name='fullname'
                  placeholder='Enter your fullname'
                  required
                  className='w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 pl-11 pr-3 py-3 rounded-lg outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition'
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className='block mb-2 font-medium text-gray-700 dark:text-gray-200'>
                Email Address
              </label>

              <div className='relative'>
                <MdEmail className='absolute left-3 top-3 text-gray-400' size={20} />

                <input
                  type='email'
                  name='email'
                  placeholder='Enter your email'
                  required
                  className='w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 pl-11 pr-3 py-3 rounded-lg outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition'
                />
              </div>
            </div>

            {/* Mobile */}
            <div>
              <label className='block mb-2 font-medium text-gray-700 dark:text-gray-200'>
                Mobile Number
              </label>

              <div className='relative'>
                <MdPhone className='absolute left-3 top-3 text-gray-400' size={20} />

                <input
                  type='tel'
                  name='mobile'
                  placeholder='Enter 10 digit mobile number'
                  pattern='[0-9]{10}'
                  maxLength={10}
                  required
                  className='w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 pl-11 pr-3 py-3 rounded-lg outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition'
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className='block mb-2 font-medium text-gray-700 dark:text-gray-200'>
                Your Message
              </label>

              <div className='relative'>
                <MdMessage className='absolute left-3 top-3 text-gray-400' size={20} />

                <textarea
                  name='message'
                  placeholder='Write your message here...'
                  rows={5}
                  required
                  className='w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 pl-11 pr-3 py-3 rounded-lg outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition resize-none'
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type='submit'
              className='w-full flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300'
            >
              <MdSend size={20} />
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>
  )
}

export default Contacts
