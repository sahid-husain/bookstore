import React from 'react'

const Cards = ({item}) => {
  return (
    <div className='my-3'>
        <div className="card bg-base-100 w-full shadow-sm shadow-sm hover:scale-105 duration-200">
        <figure>
            <img
            src={item.image}
            alt="Shoes" />
        </figure>
        <div className="card-body">
            <h2 className="card-title">
                {item.name}
            <div className="badge badge-secondary">{item.category}</div>
            </h2>
            <p className='text-start'>{item.title}</p>
            <div className="card-actions justify-between">
            <div className="badge badge-outline">${item.price}</div>
            <div className="badge badge-outline hover:bg-pink-500 hover:text-white hover:p-2">Buy now</div>
            </div>
        </div>
        </div>
    </div>
  )
}

export default Cards