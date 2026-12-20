
import React from 'react'

const Contacts = () => {

  const handelSubmit = async (e) => {
    try {
      e.preventDefault()

      const formData = new FormData(e.target)

      const fullname = formData.get("fullname")
      const email = formData.get("email")
      const mobile = formData.get("mobile")
      const message = formData.get("message")

      const payload = {
        fullname,
        email,
        mobile,
        message
      }

      console.log(payload)

      e.target.reset()

    }
    catch (err) {
      console.log(err.message)
    }
  }

  return (
    <div className='min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center px-4 py-24'>

      <div className='bg-white dark:bg-gray-800 dark:text-white rounded-lg shadow-lg p-6 md:w-[550px] w-full'>

        <h1 className='text-2xl font-bold text-center'>
          Contact Us
        </h1>

        <p className='text-gray-500 dark:text-gray-300 text-center mt-2'>
          Feel free to contact us for any questions or suggestions.
        </p>

        <form className='space-y-4 mt-6' onSubmit={handelSubmit}>

          {/* Fullname */}
          <div className='flex flex-col gap-1'>
            <label>Fullname</label>

            <input
              type='text'
              name='fullname'
              placeholder='Enter your fullname'
              required
              className='border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2 rounded outline-none'
            />
          </div>

          {/* Email */}
          <div className='flex flex-col gap-1'>
            <label>Email Id</label>

            <input
              type='email'
              name='email'
              placeholder='Enter your email'
              required
              className='border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2 rounded outline-none'
            />
          </div>

          {/* Mobile */}
          <div className='flex flex-col gap-1'>
            <label>Mobile</label>

            <input
              type='tel'
              name='mobile'
              placeholder='Enter your mobile'
              pattern='[0-9]{10}'
              maxLength={10}
              required
              className='border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2 rounded outline-none'
            />
          </div>

          {/* Message */}
          <div className='flex flex-col gap-1'>
            <label>Message</label>

            <textarea
              name='message'
              placeholder='Write your message here...'
              rows={5}
              required
              className='border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2 rounded outline-none resize-none'
            />
          </div>

          {/* Submit */}
          <button
            type='submit'
            className='bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-lg w-full duration-300'
          >
            Send Message
          </button>

        </form>

      </div>

    </div>
  )
}

export default Contacts
