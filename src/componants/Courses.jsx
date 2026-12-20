import React from 'react'
import listData from "../../public/list.json"
import Cards from "./Cards";
import { Link } from 'react-router-dom';

const Courses = () => {
  return (
    <div className='text-center items-center justify-center md:mt-28 mt-18 max-w-screen-2xl container mx-auto md:px-20 px-4'>
      <div className=''>
        <h1 className='text-2xl font-bold'>We`re delighted to have you <span className='text-pink-500'>Here!:)</span></h1>
        <p className='mt-8'>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod, excepturi ipsam! Dicta non omnis quisquam id labore blanditiis nesciunt, dolores ab et dignissimos fuga consequuntur, neque, vitae exercitationem voluptas fugit! Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam dolor aspernatur obcaecati quae itaque dolores voluptatibus cum consequuntur! Ullam vel optio beatae porro esse debitis quisquam quia natus aspernatur ducimus!
        </p>
        <Link to="/">
        <button className='bg-pink-500 text-white rounded-lg px-6 py-2 hover:bg-pink-600 mt-3'>Back</button>
        </Link>
      </div>
      <div className=' mt-12 grid md:grid-cols-4 grid-cols-1 gap-4'>
        {
          listData.map((item, index)=>(
            <Cards item={item} key={item.id || item._id || index}/>
          ))
        }
      </div>
    </div>
  )
}

export default Courses