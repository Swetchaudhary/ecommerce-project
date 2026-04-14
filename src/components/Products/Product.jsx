import React, { useState } from 'react'
import ProductList from './ProductList'
import { GoHeartFill } from 'react-icons/go'

const Product = ({searchTerm , addToCart , addToWishlist , wishlist}) => {

    const categories = ['All', 'Mens', 'Womens', 'Kids', 'New Arrivals', 'On Sale']

    const [activeTab, setActiveTab] = useState('All')

    const filteredItems=ProductList.filter(item=>{
        const matchesCategry = 
        (activeTab === 'All') ||
        (activeTab === 'New Arrivals' && item.newArrival) ||
        (activeTab === 'On Sale' && item.onSale) ||
        (activeTab ===item.category)

        const matchesSearch = item.name.toLowerCase().includes((searchTerm || '').toLowerCase());

        return matchesCategry && matchesSearch; 
    })

    const renderproducts = filteredItems.map(product => {
        return (
            // cards 
            <div key={product.id} className='bg-zinc-100 p-5 border-1 border-zinc-300 rounded-lg'>
                <div className='flex justify-between items-center'>
                    <button className={` text-3xl cursor-pointer
                     ${wishlist.some(item=> item.id === product.id) ? 
                        'text-red-600' : 'text-zinc-300'
                     }`}
                    onClick={()=>addToWishlist(product)}>
                        <GoHeartFill />
                    </button>

                    <div>
                        {
                            (product.onSale || product.newArrival) &&
                            (
                                <span className={`px-3 py-1 text-white
                                 ${product.onSale ? 'bg-red-600' : 'bg-green-600'}`}>
                                    {product.onSale ? 'Sale' : 'New'}
                                </span>
                            )
                        }
                    </div>
                </div>

                {/* product image  */}
                <div className=' w-full h-[30vh] '>
                    <img src={product.image} />
                </div>

                {/* product detail  */}
                <div className='text-center mt-3'>
                    <h3 className='text-[1.4rem] font-semibold'>{product.name}</h3>

                    <div className='mt-1 mb-5'>
                        {
                            product.onSale && 
                            (
                                <span className='text-zinc-600 font-semibold text-lg line-through mr-8'>${product.oldPrice .toFixed(2)}</span>
                            )
                        }
                        <span className='text-red-600 font-semibold text-lg'>${product.price.toFixed(2)}</span>
                    </div>
                    <button className='bg-blue-600 text-white text-lg py-3 w-full rounded-lg cursor-pointer active:bg-blue-700 '
                    onClick={()=>addToCart(product)}>
                        Add To Cart
                        </button>
                </div>
            </div>
        )
    })

    return (
        <section id='product-section' className='max-w-[1300px] mx-auto px-12 py-10'>
            {/* tabs */}
            <div className='flex gap-3 items-center justify-center mt-8'>
                {
                    categories.map(category => {
                        return (
                            <button key={category}
                                className={` text-lg px-8 py-2 rounded-full cursor-pointer 
                                ${activeTab === category ? 'bg-blue-600 text-white' : 'bg-zinc-100 text-zinc-800'}`}
                                onClick={() => setActiveTab(category)}>
                                {category}
                            </button>
                        )
                    })
                }
            </div>

            {/* product listing  */}

            <div className='grid grid-cols-4 gap-9  mt-12'>
                {
                    filteredItems.length === 0 ?
                    <p className='col-span-4 text-center text-zinc-800 text-lg'>No Product Found</p> :
                    renderproducts
                }
            </div>
        </section>
    )
}

export default Product