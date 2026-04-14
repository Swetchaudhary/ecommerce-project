import React from 'react'
import Sweater from '../../assets/sweater.png'


const Wishlist = ({ activePanel, handleClose, wishlist ,addToCart , clearWishlist}) => {
  return (
    <div className={`flex flex-col justify-between gap-5 bg-zinc-100 fixed top-0 bottom-0 right-0 z-40 left-auto w-[400px] border-l border-zinc-300 py-7 transform transition-transform duration-300
        ${activePanel === 'wishlist' ? 'translate-x-0' : 'translate-x-full'} `}>
      {/* heading */}
      <div className='px-10'>
        <h3 className='text-3xl text-zinc-800 font-bold text-center'>Your Wishlist</h3>
      </div>

      {/* cart itmes  */}
      <div className='flex-1 flex flex-col gap-2'>
        {
          wishlist.length === 0 ?
          (<p className='text-zinc-800 text-center'>Your Wishlist is Empty</p>) :
          (
            wishlist.map((product, index) => {
            return (
              <div key={product} className={`flex items-center gap-3 px-5 py-1 border-y-1 border-zinc-300
              ${index % 2 === 0 ? 'bg-blue-100' : 'bg-white'}`}>
                {/* cart image */}
                <div className='w-20 h-20 '>
                  <img src={product.image} className='w-full h-full object-contain' />
                </div>

                {/* product detail  */}
                <div className='flex-1'>
                  <div className='flex justify-between'>
                    <h4 className='font-semibold text-zinc-800 text-lg'>{product.name}</h4>
                    <p>Added:{product.addedDate}</p>
                  </div>

                  <div className='flex justify-between'>
                    <div >
                      {
                        product.onSale &&
                        (
                          <span className='text-zinc-600 font-semibold text-lg line-through mr-4'>${product.oldPrice.toFixed(2)}</span>
                        )
                      }
                      <span className='text-red-600 font-semibold text-lg '>${product.price.toFixed(2)}</span>
                    </div>
                    <button className='bg-blue-600 text-white px-5 py-[5px] rounded-full cursor-pointer active:bg-blue-700 ' onClick={()=> addToCart(product)}>Add To Cart</button>
                  </div>
                </div>
              </div>
            )
          })
          )
        }
      </div>


      {/* button  */}
      <div className='flex gap-x-2  px-10'>
        <button className='bg-blue-600 text-white flex-1 h-[7vh] cursor-pointer active:bg-blue-700' onClick={handleClose}>Close</button>
        <button className='bg-blue-600 text-white flex-1 h-[7vh] cursor-pointer active:bg-blue-700' onClick={clearWishlist}>Clear All</button>
      </div>
    </div>
  )
}

export default Wishlist