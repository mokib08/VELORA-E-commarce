import { Route, Routes } from 'react-router-dom'
import Home from '../pages/home/Home'
import Product from '../pages/product/Product'
import ProductDetails from '../pages/product/ProductDetails'
import Wishlist from '../pages/favorite/Fev'
import Cart from '../pages/cart/Cart'
import Checkout from '../pages/checkout/Checkout'
import About from '../pages/about/About'
import Service from '../pages/service/Service'
import OrderSuccess from '../pages/order/OrderSuccess'
import NotFound from '../pages/NotFound'
import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'

const Mainroutes = () => {
  return (
    <Routes>

        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />

        <Route path='/' element={<Home /> } />
        <Route path='/shop' element={<Product /> } />
        <Route path='/product' element={<Product /> } />
        <Route path='/product/:id' element={<ProductDetails /> } />
        <Route path='/product/details/:id' element={<ProductDetails /> } />
        <Route path='/wishlist' element={<Wishlist /> } />
        <Route path='/fev' element={<Wishlist /> } />
        <Route path='/cart' element={<Cart /> } />
        <Route path='/checkout' element={<Checkout /> } />
        <Route path='/about' element={<About /> } />
        <Route path='/service' element={<Service /> } />
        <Route path='/order-success' element={<OrderSuccess /> } />
        <Route path='*' element={<NotFound /> } />

    </Routes>
  )
}

export default Mainroutes
