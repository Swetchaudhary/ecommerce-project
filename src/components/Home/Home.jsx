import React, { useEffect, useState } from 'react'
import Navbar from '../Navbar/Navbar'
import Banner from '../Banner/Banner'
import Product from '../Products/Product'
import Cart from '../Cart/Cart'
import Wishlist from '../Wishlist/Wishlist'
import OrderSummary from '../OrderSummary/OrderSummary'
import OrderPlace from '../OrderPlace/OrderPlace'

const Home = () => {

  const [searchTerm, setSearchTerm] = useState('');

  const [isScrolled, setIsScrolled] = useState(false);

  const [activePanel, setActivePanel] = useState(null);

  const [orderSummary,setOrderSummary] = useState(false);
  
  const [orderPlaced,setOrderPlaced] = useState(false);

  const [cart, setCart] = useState(()=>{
    const storeCart=localStorage.getItem('cart');
    return storeCart ? JSON.parse(storeCart) : []
  });

  const[wishlist,setWishlist] = useState(()=>{
    const storeWishlist=localStorage.getItem('wishlist');
    return storeWishlist ? JSON.parse(storeWishlist) : []
  });

  //total calculation
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const shippingFee = totalItems * 2;
  const orderTotal = subtotal + shippingFee;

  useEffect(() => {
    const changeNavbar = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', changeNavbar);
  }, [])

  // scroll handle 
  const handleScroll = () => {
    const section = document.getElementById('product-section')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  useEffect(() => {
    localStorage.setItem('cart',JSON.stringify(cart))
    localStorage.setItem('wishlist',JSON.stringify(wishlist))
  },[cart,wishlist])

  // cart and wishlist showtab function 
  const handlePanel = (tabName) => {
    setActivePanel(prev => (
      prev === tabName ? null : tabName
    ))
  }

  // closepanel function
  const handleClose = () => setActivePanel(null)

  //quantityIncrement function
  const quantityIncrement = (product) => {
    setCart(cart.map(item =>
      item.id === product.id ?
        { ...item, quantity: item.quantity + 1 } : item
    ))
  }

  //quantityDecrement function
  const quantityDecrement = (product) => {
    setCart(cart.map(item =>
      item.id === product.id && item.quantity > 1 ?
        { ...item, quantity: item.quantity - 1 } : item
    ))
  }


  //addtocart function
  const addToCart = (product) => {
    const alreadyAdded = cart.find(item => item.id === product.id);
    if (alreadyAdded) {
      alert('Item is already in the cart')
      return;
    }
    setCart([...cart, { ...product, quantity: 1 }])
  }

  //remove item from cart 
  const removeItem = (product) => {
    setCart(cart.filter(item => item.id !== product.id))
  }

  //wishlist function
  const addToWishlist = (product) =>{
    const isWishList=wishlist.some(item=> item.id === product.id);
    if(isWishList){
      setWishlist(wishlist.filter(item=> item.id !== product.id))
    }
      else{
        const addedDate= new Date().toLocaleDateString('en-GB');
        setWishlist([...wishlist,{...product , addedDate }])
      }
  } 

  //clear wishlist function
  const clearWishlist= ()=>{
    setWishlist([])
  }

  return (
    <div>
      <Navbar
        handleScroll={handleScroll}
        setSearchTerm={setSearchTerm}
        isScrolled={isScrolled}
        handlePanel={handlePanel}
        totalItems={totalItems}
        wishlist={wishlist}
      />

      <Banner />


      {/* product */}
      <Product
        searchTerm={searchTerm}
        addToCart={addToCart}
        addToWishlist={addToWishlist}
        wishlist={wishlist}
      />


      {/* cart  */}
      <Cart
        activePanel={activePanel}
        handleClose={handleClose}
        cart={cart}
        removeItem={removeItem}
        quantityIncrement={quantityIncrement}
        quantityDecrement={quantityDecrement}
        subtotal={subtotal}
        shippingFee={shippingFee}
        orderTotal={orderTotal}
        setOrderSummary={setOrderSummary} />


      {/*  Wishlist */}
      <Wishlist
        activePanel={activePanel}
        handleClose={handleClose} 
        wishlist={wishlist}
        addToCart={addToCart}
        clearWishlist={clearWishlist} />

      {/* ordersummary */}
      {
        orderSummary &&
        <OrderSummary
          cart={cart}
          subtotal={subtotal}
          shippingFee={shippingFee}
          orderTotal={orderTotal}
          setOrderSummary={setOrderSummary}
          setOrderPlaced={setOrderPlaced}
          setCart={setCart} />
      }

      {/* orderplaced */}
      {
        orderPlaced &&
        <OrderPlace 
         setOrderPlaced={setOrderPlaced}/>
      }

    </div>
  )
}

export default Home