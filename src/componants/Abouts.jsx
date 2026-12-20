
import React from 'react'
import { Link } from 'react-router-dom'

const Abouts = () => {
  return (
    <div className='min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white'>

      {/* About Header */}
      <div className='text-center py-20 px-4'>
        <h1 className='text-4xl font-bold'>
          About <span className='text-pink-500'>BookStore</span>
        </h1>

        <p className='text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto'>
          Welcome to BookStore, your favorite destination for discovering
          and purchasing books. We believe that books open doors to
          knowledge, imagination and endless possibilities.
        </p>
      </div>

      {/* About Content */}
      <div className='container mx-auto px-4 md:px-20 pb-16'>

        <div className='grid md:grid-cols-2 gap-10 items-center'>

          {/* Image */}
          <div>
            <img
              src='https://images.unsplash.com/photo-1507842217343-583bb7270b66'
              alt='BookStore Library'
              className='w-full h-[350px] object-cover rounded-lg shadow-lg'
            />
          </div>

          {/* Text */}
          <div>
            <h2 className='text-3xl font-bold mb-4'>
              Who We Are
            </h2>

            <p className='text-gray-600 dark:text-gray-300 leading-7'>
              BookStore is an online platform created for book lovers.
              Our goal is to make reading accessible and enjoyable for
              everyone. We offer a wide collection of books across
              different categories.
            </p>

            <p className='text-gray-600 dark:text-gray-300 leading-7 mt-4'>
              Whether you love fiction, technology, education or
              personal development, you can discover something
              interesting at BookStore.
            </p>

            <Link
              to='/courses'
              className='inline-block bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-lg mt-6 duration-300'
            >
              Explore Books
            </Link>
          </div>

        </div>

        {/* Mission and Vision */}
        <div className='grid md:grid-cols-2 gap-8 mt-20'>

          <div className='bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md'>
            <h2 className='text-2xl font-bold text-pink-500 mb-4'>
              Our Mission
            </h2>

            <p className='text-gray-600 dark:text-gray-300 leading-7'>
              Our mission is to encourage reading habits and provide
              readers with easy access to quality books at affordable
              prices.
            </p>
          </div>

          <div className='bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md'>
            <h2 className='text-2xl font-bold text-pink-500 mb-4'>
              Our Vision
            </h2>

            <p className='text-gray-600 dark:text-gray-300 leading-7'>
              Our vision is to build a community of passionate readers
              where everyone can learn, explore and grow through books.
            </p>
          </div>

        </div>

        {/* Why Choose Us */}
        <div className='mt-20 text-center'>

          <h2 className='text-3xl font-bold mb-10'>
            Why Choose Us?
          </h2>

          <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6'>

            <div className='bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md'>
              <h3 className='text-xl font-semibold text-pink-500'>
                Wide Collection
              </h3>

              <p className='text-gray-600 dark:text-gray-300 mt-3'>
                Explore books from different categories and genres.
              </p>
            </div>

            <div className='bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md'>
              <h3 className='text-xl font-semibold text-pink-500'>
                Affordable Prices
              </h3>

              <p className='text-gray-600 dark:text-gray-300 mt-3'>
                Find your favorite books at budget-friendly prices.
              </p>
            </div>

            <div className='bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md'>
              <h3 className='text-xl font-semibold text-pink-500'>
                Easy Shopping
              </h3>

              <p className='text-gray-600 dark:text-gray-300 mt-3'>
                Enjoy a simple and convenient online shopping experience.
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Abouts
