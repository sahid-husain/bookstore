import React from 'react'

const Bainer = () => {
  return (
    <div className='flex flex-col md:flex-row max-w-screen-2xl container mx-auto md:px-20 px-4 mt-25'>
        <div className='md:w-1/2 md:order-1 order-2 mt-4 md:mt-0 md:pr-12'>
            <div className='space-y-8'>
                <h1 className='text-4xl font-medium'>Hello welcomes here to learn something <span className='text-pink-500 font-medium'>new everyday!!!</span></h1>
                <p className='text-xl text-justify'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Alias molestias, ipsum sit eligendi nulla nam ex excepturi optio ab reprehenderit quam blanditiis illum corrupti laudantium possimus dolore odit necessitatibus provident.</p>
            <div className='-m-0'>
            <div className='space-y-4'>
                <input placeholder='email' className='border border-gray-200 rounded w-full px-2 py-2' />
            <button className='bg-pink-500 text-white px-5 py-2 rounded-lg'>Send</button>
            </div>

            </div>
            </div>
        </div>
        <div className='md:w-1/2 md:order-2 order-1'>
            <img src="/images/bainer.jpg" className='w-full md: h-110 h-55 object-cover rounded-xl' />
        </div>
    </div>
  )
}

export default Bainer